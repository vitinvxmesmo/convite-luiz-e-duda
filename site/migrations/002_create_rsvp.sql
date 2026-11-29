CREATE TABLE IF NOT EXISTS rsvp_guests (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  phone TEXT NOT NULL,
  normalized_phone TEXT NOT NULL,
  attendance BOOLEAN NOT NULL,
  notes TEXT NOT NULL DEFAULT '',
  duplicate_status TEXT NOT NULL DEFAULT 'clear' CHECK (duplicate_status IN ('clear', 'suspected', 'verified_distinct', 'confirmed_duplicate')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvp_companions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  guest_id UUID NOT NULL REFERENCES rsvp_guests(id) ON DELETE CASCADE,
  full_name TEXT NOT NULL,
  normalized_name TEXT NOT NULL,
  phone TEXT,
  normalized_phone TEXT,
  duplicate_status TEXT NOT NULL DEFAULT 'clear' CHECK (duplicate_status IN ('clear', 'suspected', 'verified_distinct', 'confirmed_duplicate')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvp_identity_keys (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  normalized_name TEXT NOT NULL,
  normalized_phone TEXT,
  guest_id UUID REFERENCES rsvp_guests(id) ON DELETE CASCADE,
  companion_id UUID REFERENCES rsvp_companions(id) ON DELETE CASCADE,
  duplicate_status TEXT NOT NULL DEFAULT 'clear' CHECK (duplicate_status IN ('clear', 'suspected', 'verified_distinct', 'confirmed_duplicate')),
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  CHECK ((guest_id IS NOT NULL) <> (companion_id IS NOT NULL))
);

CREATE UNIQUE INDEX IF NOT EXISTS rsvp_identity_exact_idx
  ON rsvp_identity_keys (normalized_name, normalized_phone)
  WHERE normalized_phone IS NOT NULL;
CREATE INDEX IF NOT EXISTS rsvp_guests_name_idx ON rsvp_guests (normalized_name);
CREATE INDEX IF NOT EXISTS rsvp_guests_phone_idx ON rsvp_guests (normalized_phone);
CREATE INDEX IF NOT EXISTS rsvp_companions_name_idx ON rsvp_companions (normalized_name);
CREATE INDEX IF NOT EXISTS rsvp_companions_phone_idx ON rsvp_companions (normalized_phone);
CREATE INDEX IF NOT EXISTS rsvp_identity_name_idx ON rsvp_identity_keys (normalized_name);

CREATE TABLE IF NOT EXISTS rsvp_duplicate_reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  identity_key_id UUID NOT NULL REFERENCES rsvp_identity_keys(id) ON DELETE CASCADE,
  status TEXT NOT NULL CHECK (status IN ('clear', 'suspected', 'verified_distinct', 'confirmed_duplicate')),
  notes TEXT NOT NULL DEFAULT '',
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS rsvp_rate_limits (
  rate_key TEXT PRIMARY KEY,
  window_started_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  request_count INTEGER NOT NULL DEFAULT 0
);
