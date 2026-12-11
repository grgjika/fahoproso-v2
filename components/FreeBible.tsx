"use client";

import { FormEvent, useState } from "react";
import { CheckCircle2, ClipboardList, Gift, Heart, PackageCheck } from "lucide-react";
import { bibleCopy, type BibleLocale } from "@/components/bibleCopy";

const FORM_URL = "https://formspree.io/f/mjgzkoap";
const STEP_ICONS = [ClipboardList, PackageCheck, Gift];

const raised =
  "rounded-3xl border border-[#f0e6c8] bg-white shadow-[0_6px_0_#e8dcb4,0_26px_40px_-22px_rgba(20,33,61,0.4)]";
const input = "warm-input mt-1 w-full px-3 py-2.5 text-slate-900 placeholder:text-slate-400";
const label = "block text-sm font-semibold text-[#14213D]";

export default function FreeBible({ locale = "en" }: { locale?: BibleLocale }) {
  const c = bibleCopy[locale];
  const [status, setStatus] = useState<"idle" | "sending" | "done" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "").trim()) {
      setStatus("done");
      return;
    }
    const need = ["firstName", "street", "city", "state", "zip"];
    if (need.some((k) => !String(data.get(k) || "").trim()) || !data.get("consent")) {
      setMessage(c.f.required);
      return;
    }
    setMessage("");
    setStatus("sending");
    const out = new FormData();
    out.set(
      "_subject",
      `Free Bible request: ${String(data.get("firstName"))} ${String(data.get("lastName") || "")}`.trim()
    );
    out.set("formType", "Free Bible request");
    for (const key of ["firstName", "lastName", "email", "phone", "street", "apt", "city", "state", "zip", "language", "message"]) {
      out.set(key, String(data.get(key) || "").trim() || "(not given)");
    }
    out.set("consentGiven", "Yes (free gift, no obligation)");
    out.set("pageLanguage", locale);
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: out,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag?.("event", "generate_lead", {
          event_label: "Free Bible request",
        });
        form.reset();
        setStatus("done");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  return (
    <>
      {/* Mission */}
      <section className="bg-gradient-to-b from-[#fff1cf] via-[#fff8e8] to-white pb-16 pt-14">
        <div className="mx-auto max-w-4xl px-6 text-center">
          <span className="warm-badge mx-auto h-16 w-16">
            <Heart className="h-8 w-8" />
          </span>
          <p className="mt-6 text-sm font-bold uppercase tracking-[0.25em] text-[#9c7a12]">{c.eyebrow}</p>
          <h1 className="mt-3 text-4xl font-bold leading-tight text-[#14213D] md:text-6xl">
            {c.h1a}
            <span className="block text-[#9c7a12]">{c.h1b}</span>
          </h1>
          <div className="mx-auto mt-6 h-1 w-20 rounded-full bg-[#C9A227]" />
          <p className="mx-auto mt-8 max-w-3xl text-xl leading-9 text-slate-700">{c.lead}</p>
        </div>

        <div className="mx-auto mt-12 grid max-w-6xl gap-8 px-6 lg:grid-cols-[1.2fr_1fr]">
          <div className={`${raised} p-8 sm:p-10`}>
            <p className="text-lg leading-8 text-slate-700">{c.p1}</p>
            <p className="mt-5 text-lg leading-8 text-slate-700">{c.p2}</p>
          </div>
          <figure className={`${raised} flex flex-col justify-center bg-gradient-to-br from-white to-[#fff3d4] p-8 sm:p-10`}>
            <blockquote className="font-serif text-xl italic leading-8 text-[#14213D]">
              “{c.verse}”
            </blockquote>
            <figcaption className="mt-4 text-sm font-bold uppercase tracking-[0.18em] text-[#9c7a12]">
              {c.verseRef}
            </figcaption>
          </figure>
        </div>
      </section>

      {/* How it works */}
      <section className="bg-white pb-6 pt-2">
        <div className="mx-auto max-w-6xl px-6">
          <h2 className="text-center text-3xl font-bold text-[#14213D]">{c.stepsTitle}</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {c.steps.map(([title, text], i) => {
              const Icon = STEP_ICONS[i];
              return (
                <div key={title} className={`${raised} p-7 text-center`}>
                  <span className="warm-badge mx-auto">
                    <Icon className="h-6 w-6" />
                  </span>
                  <p className="mt-4 text-xs font-bold uppercase tracking-[0.2em] text-[#9c7a12]">{i + 1}</p>
                  <h3 className="mt-1 text-xl font-bold text-[#14213D]">{title}</h3>
                  <p className="mt-2 leading-7 text-slate-600">{text}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Request form */}
      <section id="request" className="scroll-mt-28 bg-gradient-to-b from-white to-[#fff6df] py-16">
        <div className="mx-auto max-w-3xl px-6">
          <div className="warm-card p-6 sm:p-10">
            <h2 className="text-3xl font-bold text-[#14213D]">{c.formTitle}</h2>
            <p className="mt-2 leading-7 text-slate-600">{c.formIntro}</p>

            {status === "done" ? (
              <div className="py-10 text-center" role="status">
                <span className="warm-badge mx-auto h-16 w-16">
                  <CheckCircle2 className="h-9 w-9" />
                </span>
                <h3 className="mt-5 text-2xl font-bold text-[#14213D]">{c.thanksTitle}</h3>
                <p className="mx-auto mt-2 max-w-md text-slate-700">{c.thanksText}</p>
              </div>
            ) : (
              <form onSubmit={onSubmit} noValidate className="mt-7 space-y-4">
                <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="fb-first">{c.f.firstName} *</label>
                    <input id="fb-first" name="firstName" required autoComplete="given-name" maxLength={80} className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="fb-last">{c.f.lastName}</label>
                    <input id="fb-last" name="lastName" autoComplete="family-name" maxLength={80} className={input} />
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="fb-street">{c.f.street} *</label>
                  <input id="fb-street" name="street" required autoComplete="address-line1" maxLength={120} className={input} />
                </div>
                <div>
                  <label className={label} htmlFor="fb-apt">{c.f.apt}</label>
                  <input id="fb-apt" name="apt" autoComplete="address-line2" maxLength={60} className={input} />
                </div>
                <div className="grid gap-4 sm:grid-cols-[1.4fr_0.7fr_0.9fr]">
                  <div>
                    <label className={label} htmlFor="fb-city">{c.f.city} *</label>
                    <input id="fb-city" name="city" required autoComplete="address-level2" maxLength={80} className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="fb-state">{c.f.state} *</label>
                    <input id="fb-state" name="state" required autoComplete="address-level1" maxLength={40} placeholder="MI" className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="fb-zip">{c.f.zip} *</label>
                    <input id="fb-zip" name="zip" required autoComplete="postal-code" inputMode="numeric" maxLength={12} className={input} />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className={label} htmlFor="fb-email">{c.f.email}</label>
                    <input id="fb-email" name="email" type="email" autoComplete="email" maxLength={120} className={input} />
                  </div>
                  <div>
                    <label className={label} htmlFor="fb-phone">{c.f.phone}</label>
                    <input id="fb-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} className={input} />
                  </div>
                </div>

                <div>
                  <label className={label} htmlFor="fb-lang">{c.f.language}</label>
                  <select id="fb-lang" name="language" defaultValue={c.languages[["en", "es", "el", "sq"].indexOf(locale)]} className={input}>
                    {c.languages.map((l) => (
                      <option key={l} value={l}>{l}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={label} htmlFor="fb-msg">{c.f.message}</label>
                  <textarea id="fb-msg" name="message" rows={3} maxLength={1200} className={input} />
                </div>

                <label className="flex items-start gap-3 rounded-xl bg-white/70 p-4 text-sm leading-6 text-slate-700">
                  <input type="checkbox" name="consent" className="mt-1 h-5 w-5 shrink-0 accent-[#C9A227]" />
                  <span>{c.f.consent}</span>
                </label>

                {message && (
                  <p role="alert" className="text-sm font-medium text-red-700">{message}</p>
                )}
                {status === "error" && (
                  <p role="alert" className="text-sm font-medium text-red-700">
                    {c.error}{" "}
                    <a href="tel:+16162754443" className="font-bold underline">(616) 275-4443</a>
                  </p>
                )}

                <button type="submit" disabled={status === "sending"} className="warm-btn w-full px-6 py-4 text-lg">
                  {status === "sending" ? c.f.sending : c.f.submit}
                </button>

                <p className="text-center text-xs text-slate-500">
                  {c.f.privacy}{" "}
                  <a href="/privacy" className="underline hover:text-[#14213D]">{c.f.privacyLink}</a>
                </p>
              </form>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
