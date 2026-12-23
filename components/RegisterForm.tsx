"use client";

import Link from "next/link";
import { FormEvent, useState } from "react";
import type { Locale } from "@/lib/i18n";
import { t } from "@/lib/i18n";

type Errors = Partial<Record<"name" | "email" | "telegram" | "source" | "geo" | "accept", string>>;

export function RegisterForm({ locale }: { locale: Locale }) {
  const c = t(locale);
  const [errors, setErrors] = useState<Errors>({});
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState<"idle" | "not_connected" | "error" | "confirmed">("idle");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const next: Errors = {};
    const name = String(data.get("name") || "").trim();
    const email = String(data.get("email") || "").trim();
    const telegram = String(data.get("telegram") || "").trim();
    const source = String(data.get("source") || "").trim();
    const geo = String(data.get("geo") || "").trim();
    const accept = data.get("accept") === "on";

    if (!name) next.name = c.errName;
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) next.email = c.errEmail;
    if (!telegram) next.telegram = c.errTelegram;
    if (!source) next.source = c.errSource;
    if (!geo) next.geo = c.errGeo;
    if (!accept) next.accept = c.errAccept;
    setErrors(next);
    setStatus("idle");
    if (Object.keys(next).length) return;

    setLoading(true);
    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          telegram,
          source,
          geo,
          volume: String(data.get("volume") || "").trim(),
          locale,
        }),
      });
      const payload = (await response.json().catch(() => null)) as { ok?: boolean; code?: string } | null;
      if (response.ok && payload?.ok === true) {
        setStatus("confirmed");
        form.reset();
        return;
      }
      setStatus(payload?.code === "not_connected" || response.status === 503 ? "not_connected" : "error");
    } catch {
      setStatus("error");
    } finally {
      setLoading(false);
    }
  }

  const field = "w-full border border-white/15 bg-transparent px-3 py-3 text-paper outline-none focus:border-samurai";

  return (
    <form className="grid gap-4" onSubmit={onSubmit} noValidate>
      <label className="grid gap-2 text-sm">
        {c.formName}
        <input className={field} name="name" autoComplete="nickname" />
        {errors.name ? <span className="text-samurai" role="alert">{errors.name}</span> : null}
      </label>
      <label className="grid gap-2 text-sm">
        {c.formEmail}
        <input className={field} name="email" type="email" autoComplete="email" />
        {errors.email ? <span className="text-samurai" role="alert">{errors.email}</span> : null}
      </label>
      <label className="grid gap-2 text-sm">
        {c.formTelegram}
        <input className={field} name="telegram" autoComplete="off" />
        {errors.telegram ? <span className="text-samurai" role="alert">{errors.telegram}</span> : null}
      </label>
      <label className="grid gap-2 text-sm">
        {c.formSource}
        <input className={field} name="source" />
        {errors.source ? <span className="text-samurai" role="alert">{errors.source}</span> : null}
      </label>
      <label className="grid gap-2 text-sm">
        {c.formGeo}
        <input className={field} name="geo" />
        {errors.geo ? <span className="text-samurai" role="alert">{errors.geo}</span> : null}
      </label>
      <label className="grid gap-2 text-sm">
        <span>
          {c.formVolume} <span className="text-steel">({c.formOptional})</span>
        </span>
        <input className={field} name="volume" />
      </label>
      <label className="flex items-start gap-3 text-sm text-steel">
        <input className="mt-1" name="accept" type="checkbox" />
        <span>
          {c.formAccept}{" "}
          <Link className="text-paper underline" href={`/${locale}/terms`}>
            {c.footerTerms}
          </Link>
          {", "}
          <Link className="text-paper underline" href={`/${locale}/privacy`}>
            {c.footerPrivacy}
          </Link>
        </span>
      </label>
      {errors.accept ? <span className="text-sm text-samurai" role="alert">{errors.accept}</span> : null}
      <button className="bg-samurai px-4 py-3 font-semibold text-paper disabled:opacity-60" type="submit" disabled={loading}>
        {loading ? c.formLoading : c.formSubmit}
      </button>
      {status === "not_connected" ? (
        <p className="border border-samurai/40 bg-samurai/10 px-3 py-3 text-sm" role="alert" data-register-status="not-connected">
          {c.errNotConnected}
        </p>
      ) : null}
      {status === "confirmed" ? (
        <p className="border border-white/20 px-3 py-3 text-sm" role="status" data-register-status="confirmed">
          {locale === "ru" ? "Сервер регистрации подтвердил заявку." : "The registration backend confirmed the application."}
        </p>
      ) : null}
      {status === "error" ? (
        <p className="border border-samurai/40 bg-samurai/10 px-3 py-3 text-sm" role="alert" data-register-status="error">
          {c.errBackend}
        </p>
      ) : null}
    </form>
  );
}
