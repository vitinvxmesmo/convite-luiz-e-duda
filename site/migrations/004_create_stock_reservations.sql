CREATE TABLE IF NOT EXISTS stock_reservations (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  order_id UUID NOT NULL REFERENCES orders(id) ON DELETE CASCADE,
  gift_id UUID NOT NULL REFERENCES gifts(id),
  quantity INTEGER NOT NULL CHECK (quantity > 0),
  status TEXT NOT NULL DEFAULT 'reserved' CHECK (status IN ('reserved','consumed','released','expired')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  expires_at TIMESTAMPTZ NOT NULL,
  consumed_at TIMESTAMPTZ,
  released_at TIMESTAMPTZ,
  UNIQUE (order_id, gift_id)
);

CREATE INDEX IF NOT EXISTS stock_reservations_expiration_idx
  ON stock_reservations (status, expires_at);
CREATE INDEX IF NOT EXISTS stock_reservations_order_idx
  ON stock_reservations (order_id, status);
CREATE UNIQUE INDEX IF NOT EXISTS stock_reservations_active_order_idx
  ON stock_reservations (order_id) WHERE status = 'reserved';

CREATE OR REPLACE FUNCTION reserve_order_stock(p_order_id UUID, p_expires_at TIMESTAMPTZ)
RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE item RECORD;
BEGIN
  FOR item IN
    SELECT oi.gift_id, SUM(oi.quantity)::INTEGER AS quantity
    FROM order_items oi WHERE oi.order_id = p_order_id
    GROUP BY oi.gift_id ORDER BY oi.gift_id
  LOOP
    PERFORM 1 FROM gifts WHERE id = item.gift_id FOR UPDATE;
    IF NOT FOUND THEN RAISE EXCEPTION 'GIFT_NOT_FOUND:%', item.gift_id USING ERRCODE = 'P0001'; END IF;
    UPDATE gifts SET stock_quantity = stock_quantity - item.quantity, updated_at = NOW()
      WHERE id = item.gift_id AND active = TRUE AND stock_quantity >= item.quantity;
    IF NOT FOUND THEN RAISE EXCEPTION 'INSUFFICIENT_STOCK:%', item.gift_id USING ERRCODE = 'P0001'; END IF;
    INSERT INTO stock_reservations (order_id, gift_id, quantity, expires_at)
      VALUES (p_order_id, item.gift_id, item.quantity, p_expires_at);
  END LOOP;
END;
$$;

CREATE OR REPLACE FUNCTION consume_order_stock(p_order_id UUID)
RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
  UPDATE stock_reservations SET status = 'consumed', consumed_at = COALESCE(consumed_at, NOW())
    WHERE order_id = p_order_id AND status = 'reserved';
END;
$$;

CREATE OR REPLACE FUNCTION release_order_stock(p_order_id UUID, p_expired BOOLEAN DEFAULT FALSE)
RETURNS VOID LANGUAGE plpgsql AS $$
BEGIN
  WITH released AS (
    UPDATE stock_reservations SET status = CASE WHEN p_expired THEN 'expired' ELSE 'released' END, released_at = COALESCE(released_at, NOW())
      WHERE order_id = p_order_id AND status = 'reserved' RETURNING gift_id, quantity
  )
  UPDATE gifts g SET stock_quantity = g.stock_quantity + released.quantity, updated_at = NOW()
    FROM released WHERE g.id = released.gift_id;
END;
$$;

CREATE OR REPLACE FUNCTION process_payment_event(p_payment_id TEXT, p_order_id UUID, p_status TEXT, p_amount_cents INTEGER, p_payload JSONB)
RETURNS VOID LANGUAGE plpgsql AS $$
DECLARE expected_cents INTEGER; has_reservation BOOLEAN;
BEGIN
  PERFORM 1 FROM orders WHERE id = p_order_id FOR UPDATE;
  IF NOT FOUND THEN RETURN; END IF;
  SELECT total_cents INTO expected_cents FROM orders WHERE id = p_order_id;
  IF expected_cents <> p_amount_cents THEN RAISE EXCEPTION 'PAYMENT_AMOUNT_MISMATCH' USING ERRCODE = 'P0001'; END IF;
  IF EXISTS (SELECT 1 FROM payment_events WHERE provider='mercado_pago' AND provider_event_id=p_payment_id) THEN RETURN; END IF;
  IF p_status = 'approved' THEN
    SELECT EXISTS (SELECT 1 FROM stock_reservations WHERE order_id=p_order_id AND status='reserved') INTO has_reservation;
    IF NOT has_reservation AND EXISTS (SELECT 1 FROM orders WHERE id=p_order_id AND status NOT IN ('approved')) THEN RAISE EXCEPTION 'RESERVATION_NOT_AVAILABLE' USING ERRCODE = 'P0001'; END IF;
    PERFORM consume_order_stock(p_order_id);
  ELSIF p_status IN ('rejected','cancelled','expired') THEN
    PERFORM release_order_stock(p_order_id, p_status='expired');
  END IF;
  UPDATE payments SET provider_payment_id=p_payment_id,status=p_status,updated_at=NOW() WHERE order_id=p_order_id;
  UPDATE orders SET status=p_status,paid_at=CASE WHEN p_status='approved' THEN COALESCE(paid_at,NOW()) ELSE paid_at END,updated_at=NOW() WHERE id=p_order_id;
  INSERT INTO payment_events(provider,provider_event_id,payment_id,status,payload) VALUES ('mercado_pago',p_payment_id,p_payment_id,p_status,p_payload);
END;
$$;
