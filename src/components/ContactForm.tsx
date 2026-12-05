"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Loader2, Send } from "lucide-react";
import { PROFILE } from "@/data/profile";
import { trackEvent } from "./Analytics";
import { useDict } from "@/i18n/LocaleProvider";

type Status = "idle" | "sending" | "sent" | "error";


const inputCls =
  "mt-2 w-full rounded-xl border border-white/15 bg-white/[0.04] px-4 py-3 text-sm text-white placeholder:text-gray-500 outline-none transition focus:border-accent/60 focus:bg-white/[0.06]";

export function ContactForm() {
  const t = useDict();
  const TYPES = t.form.types;
  const BUDGETS = t.form.budgets;
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState("");

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries()) as Record<string, string>;
    setStatus("sending");
    setError("");

    try {
      // 1) Own API route (Nodemailer + Gmail when GMAIL_USER / GMAIL_APP_PASSWORD are set).
      let res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      // 2) No email service configured yet → deliver straight to Gmail via FormSubmit.
      //    The very first message triggers a one-time "Activate form" email to the inbox.
      if (res.status === 503 || res.status === 404) {
        if (data.company_website) {
          setStatus("sent");
          return;
        }
        res = await fetch(`https://formsubmit.co/ajax/${PROFILE.email}`, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: data.name,
            email: data.email,
            "Project type": data.projectType,
            Budget: data.budget,
            message: data.message,
            _replyto: data.email,
            _subject: `Portfolio inquiry: ${data.projectType} — ${data.name}`,
            _template: "table",
            _captcha: "false",
          }),
        });
        const fs = (await res.json().catch(() => ({}))) as { success?: string | boolean; message?: string };
        if (!res.ok || fs.success === false || fs.success === "false") {
          throw new Error(fs.message || t.form.error);
        }
      } else {
        const json = (await res.json().catch(() => ({}))) as { error?: string };
        if (!res.ok) throw new Error(json.error || t.form.error);
      }

      trackEvent("generate_lead", { form: "contact", project_type: data.projectType, budget: data.budget });
      setStatus("sent");
      form.reset();
    } catch (err) {
      setStatus("error");
      setError(err instanceof Error ? err.message : t.form.error);
    }
  }

  if (status === "sent") {
    return (
      <div className="glass-card p-8 text-center" role="status">
        <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-400" aria-hidden="true" />
        <h3 className="dm-sans mt-4 text-xl font-bold text-white">{t.form.sentTitle}</h3>
        <p className="mt-2 text-sm text-gray-400">{t.form.sentDesc}</p>
        <button
          type="button"
          onClick={() => setStatus("idle")}
          className="mt-6 text-sm font-semibold text-white underline underline-offset-4"
        >
          {t.form.another}
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="glass-card space-y-5 p-6 md:p-8" noValidate={false}>
      {/* Honeypot — bots fill it, people never see it */}
      <input type="text" name="company_website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-200">
          {t.form.name}
          <input name="name" required minLength={2} maxLength={100} autoComplete="name" placeholder={t.form.namePh} className={inputCls} />
        </label>
        <label className="block text-sm font-medium text-gray-200">
          {t.form.email}
          <input name="email" type="email" required maxLength={200} autoComplete="email" placeholder={t.form.emailPh} className={inputCls} />
        </label>
      </div>

      <div className="grid gap-5 md:grid-cols-2">
        <label className="block text-sm font-medium text-gray-200">
          {t.form.type}
          <select name="projectType" defaultValue={TYPES[0]} className={`${inputCls} [&>option]:bg-[#0b0e13]`}>
            {TYPES.map((t) => (
              <option key={t}>{t}</option>
            ))}
          </select>
        </label>
        <label className="block text-sm font-medium text-gray-200">
          {t.form.budget}
          <select name="budget" defaultValue={BUDGETS[0]} className={`${inputCls} [&>option]:bg-[#0b0e13]`}>
            {BUDGETS.map((b) => (
              <option key={b}>{b}</option>
            ))}
          </select>
        </label>
      </div>

      <label className="block text-sm font-medium text-gray-200">
        {t.form.details}
        <textarea
          name="message"
          required
          minLength={20}
          maxLength={5000}
          rows={6}
          placeholder={t.form.detailsPh}
          className={`${inputCls} resize-y`}
        />
      </label>

      {status === "error" && (
        <p role="alert" className="rounded-xl border border-red-400/30 bg-red-500/10 px-4 py-3 text-sm text-red-200">
          {error} {t.form.errorEmail}{" "}
          <a href={`mailto:${PROFILE.email}`} className="underline">
            {PROFILE.email}
          </a>
          .
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="btn-primary inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition hover:-translate-y-0.5 disabled:opacity-60 md:w-auto"
      >
        {status === "sending" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" /> {t.form.sending}
          </>
        ) : (
          <>
            <Send className="h-4 w-4 rtl:-scale-x-100" aria-hidden="true" /> {t.form.send}
          </>
        )}
      </button>
    </form>
  );
}
