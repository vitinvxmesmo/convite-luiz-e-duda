"use client";
import { ChevronDown, Download, Plus, Search, Trash2, X } from "lucide-react";
import { useCallback, useEffect, useMemo, useState } from "react";
import { formatPhone } from "@/lib/phone";
type Person = {
  id: string;
  name: string;
  normalizedPhone: string;
  role: "primary" | "companion";
  attending: boolean;
};
type Group = {
  id: string;
  attending: boolean;
  totalPeople: number;
  notes?: string;
  createdAt?: { _seconds?: number };
  attendees: Person[];
};
export default function GuestsManager() {
  const [groups, setGroups] = useState<Group[]>([]),
    [loading, setLoading] = useState(true),
    [error, setError] = useState(""),
    [query, setQuery] = useState(""),
    [status, setStatus] = useState("all"),
    [open, setOpen] = useState(false),
    [expanded, setExpanded] = useState<string | null>(null);
  const load = useCallback(async () => {
    setLoading(true);
    const response = await fetch("/api/admin/rsvp-groups");
    if (response.status === 401) {
      setError("Sua sessão expirou. Entre novamente.");
      setLoading(false);
      return;
    }
    const data = await response.json();
    if (!response.ok)
      setError(data.message || "Não foi possível carregar os convidados.");
    else setGroups(data.groups || []);
    setLoading(false);
  }, []);
  useEffect(() => {
    const timer = setTimeout(load, 0);
    return () => clearTimeout(timer);
  }, [load]);
  const filtered = useMemo(
    () =>
      groups.filter(
        (g) =>
          (status === "all" || String(g.attending) == status) &&
          g.attendees.some((p) =>
            `${p.name} ${p.normalizedPhone}`
              .toLowerCase()
              .includes(query.toLowerCase()),
          ),
      ),
    [groups, query, status],
  );
  async function remove(group: Group) {
    if (!confirm(`Remover este grupo e ${group.totalPeople} pessoa(s)?`))
      return;
    const response = await fetch(`/api/admin/rsvp-groups/${group.id}`, {
      method: "DELETE",
    });
    if (response.ok) load();
    else alert("Não foi possível excluir o grupo.");
  }
  return (
    <>
      <div className="grid gap-3 lg:grid-cols-[1fr_auto_auto]">
        <label className="relative">
          <span className="sr-only">Buscar qualquer integrante</span>
          <Search className="absolute left-3 top-3.5" size={17} />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="field pl-10"
            placeholder="Nome ou telefone"
          />
        </label>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          aria-label="Filtrar por presença"
          className="field"
        >
          <option value="all">Todos os status</option>
          <option value="true">Confirmados</option>
          <option value="false">Não comparecerão</option>
        </select>
        <button onClick={() => setOpen(true)} className="btn btn-dark">
          <Plus size={16} className="mr-2" />
          Adicionar
        </button>
      </div>
      <div className="mt-4 flex gap-2">
        <a
          className="btn bg-white"
          href="/api/admin/exports/attendees?format=pdf"
        >
          <Download size={16} className="mr-2" />
          PDF
        </a>
        <a
          className="btn bg-white"
          href="/api/admin/exports/attendees?format=txt"
        >
          <Download size={16} className="mr-2" />
          TXT
        </a>
      </div>
      {loading ? (
        <Skeleton />
      ) : error ? (
        <State title="Não foi possível carregar" text={error} />
      ) : !filtered.length ? (
        <State
          title="Nenhuma confirmação"
          text="Os grupos cadastrados pelo convite ou pelo painel aparecerão aqui."
        />
      ) : (
        <div className="mt-6 grid gap-3">
          {filtered.map((g) => {
            const primary = g.attendees.find((p) => p.role === "primary"),
              show = expanded === g.id;
            return (
              <article
                className="border border-[#b7975d55] bg-white"
                key={g.id}
              >
                <button
                  aria-expanded={show}
                  onClick={() => setExpanded(show ? null : g.id)}
                  className="flex min-h-24 w-full items-center justify-between gap-3 p-4 text-left"
                >
                  <div className="min-w-0">
                    <p className="truncate font-semibold">
                      {primary?.name || "Responsável não encontrado"}
                    </p>
                    <p className="mt-1 text-sm text-[#6d665d]">
                      {primary ? formatPhone(primary.normalizedPhone) : "—"}
                    </p>
                    <div className="mt-2 flex flex-wrap gap-2 text-[10px] uppercase tracking-wider">
                      <span className="border px-2 py-1">
                        {g.attending ? "Confirmado" : "Não comparecerá"}
                      </span>
                      <span className="border px-2 py-1">
                        {g.totalPeople} pessoa(s)
                      </span>
                    </div>
                  </div>
                  <ChevronDown
                    className={`shrink-0 transition ${show ? "rotate-180" : ""}`}
                  />
                </button>
                {show ? (
                  <div className="border-t border-[#b7975d33] p-4">
                    <h3 className="text-xl">Integrantes</h3>
                    <div className="mt-3 grid gap-2">
                      {g.attendees.map((p) => (
                        <div
                          className="flex justify-between gap-3 bg-[#f5f0e5] p-3 text-sm"
                          key={p.id}
                        >
                          <div>
                            <strong>{p.name}</strong>
                            <p className="text-[#6d665d]">
                              {formatPhone(p.normalizedPhone)}
                            </p>
                          </div>
                          <span className="text-[10px] uppercase tracking-wider">
                            {p.role === "primary"
                              ? "Responsável"
                              : "Acompanhante"}
                          </span>
                        </div>
                      ))}
                    </div>
                    <button
                      onClick={() => remove(g)}
                      className="btn mt-4 border-red-900 text-red-900"
                    >
                      <Trash2 size={15} className="mr-2" />
                      Excluir grupo
                    </button>
                  </div>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
      {open ? (
        <GuestForm
          close={() => setOpen(false)}
          saved={() => {
            setOpen(false);
            load();
          }}
        />
      ) : null}
    </>
  );
}
function GuestForm({ close, saved }: { close: () => void; saved: () => void }) {
  const [count, setCount] = useState(0),
    [busy, setBusy] = useState(false),
    [error, setError] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    const form = new FormData(e.currentTarget),
      payload = {
        primary: { name: form.get("name"), phone: form.get("phone") },
        attending: form.get("attending") === "true",
        companions: Array.from({ length: count }, (_, i) => ({
          name: form.get(`name_${i}`),
          phone: form.get(`phone_${i}`),
        })),
        notes: form.get("notes"),
        duplicateNameOverride: form.get("override") === "on",
      },
      response = await fetch("/api/admin/rsvp-groups", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(payload),
      }),
      data = await response.json();
    setBusy(false);
    if (response.ok) saved();
    else setError(data.message);
  }
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="guest-form-title"
      className="fixed inset-0 z-[70] overflow-y-auto bg-[#171612] p-3 sm:p-6"
    >
      <form
        onSubmit={submit}
        className="paper mx-auto min-h-full max-w-2xl p-5 text-[#171612] sm:p-8"
      >
        <button
          type="button"
          onClick={close}
          aria-label="Fechar"
          className="float-right grid size-12 place-items-center"
        >
          <X />
        </button>
        <p className="text-xs uppercase tracking-[.25em] text-[#765f35]">
          Cadastro administrativo
        </p>
        <h2 id="guest-form-title" className="mt-2 text-4xl">
          Novo grupo
        </h2>
        <div className="mt-7 grid gap-4">
          <label>
            Nome do responsável
            <input required name="name" className="field mt-2" />
          </label>
          <label>
            Telefone
            <input
              required
              name="phone"
              inputMode="tel"
              className="field mt-2"
            />
          </label>
          <label>
            Presença
            <select name="attending" className="field mt-2">
              <option value="true">Confirmada</option>
              <option value="false">Não comparecerá</option>
            </select>
          </label>
          <label>
            Quantidade de acompanhantes
            <input
              type="number"
              min="0"
              max="5"
              value={count}
              onChange={(e) =>
                setCount(Math.max(0, Math.min(5, +e.target.value)))
              }
              className="field mt-2"
            />
          </label>
          {Array.from({ length: count }, (_, i) => (
            <fieldset key={i} className="grid gap-3 border p-4">
              <legend className="serif px-2 text-xl">
                Acompanhante {i + 1}
              </legend>
              <label>
                Nome
                <input required name={`name_${i}`} className="field mt-2" />
              </label>
              <label>
                Telefone
                <input
                  required
                  name={`phone_${i}`}
                  inputMode="tel"
                  className="field mt-2"
                />
              </label>
            </fieldset>
          ))}
          <label>
            Observações
            <textarea name="notes" className="field mt-2" />
          </label>
          <label className="flex gap-3 normal-case tracking-normal">
            <input type="checkbox" name="override" />
            Cadastrar como pessoa diferente em caso de homônimo, desde que o
            telefone seja diferente.
          </label>
          {error ? (
            <p role="alert" className="text-sm text-red-900">
              {error}
            </p>
          ) : null}
          <div className="sticky bottom-0 grid grid-cols-2 gap-2 bg-[#f7f2e8] py-3">
            <button type="button" onClick={close} className="btn">
              Cancelar
            </button>
            <button disabled={busy} className="btn btn-dark">
              {busy ? "Salvando..." : "Salvar grupo"}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
function State({ title, text }: { title: string; text: string }) {
  return (
    <div className="mt-6 border border-[#b7975d55] bg-white px-5 py-12 text-center">
      <h2 className="text-2xl">{title}</h2>
      <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#6d665d]">
        {text}
      </p>
    </div>
  );
}
function Skeleton() {
  return (
    <div className="mt-6 grid gap-3">
      {[1, 2, 3].map((i) => (
        <div className="h-24 animate-pulse border bg-white/60" key={i} />
      ))}
    </div>
  );
}
