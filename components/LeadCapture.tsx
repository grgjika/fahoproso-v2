"use client";

import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { CheckCircle2, Home, Phone, X } from "lucide-react";

type Locale = "en" | "es" | "el" | "sq";

/**
 * Two friendly pop-ups that ask visitors what they need and how to reach them:
 *  1. After a visitor has scrolled a bit: "What are you looking to sell?"
 *     (pick one or more) -> we take them to the matching page -> a short
 *     "would you like us to help?" form (name, phone or email, town/ZIP).
 *  2. After 30 minutes of looking around: "We are here to help you."
 * Nothing is collected without the visitor typing it in. Closing a pop-up
 * keeps it away for a while so it never nags.
 */

const FORM_URL = "https://formspree.io/f/mjgzkoap";
const PHONE_TEL = "tel:+16162754443";
const PHONE_TEXT = "(616) 275-4443";

const MIN_SECONDS_ON_PAGE = 12; // wait before the first question
const MIN_SCROLL_PX = 500; // about one screen down
const LONG_VISIT_MINUTES = 30;
const SNOOZE_DAYS = 7;
const DONE_DAYS = 30;

type Option = {
  id: string;
  en: string; // always sent to the owner in English
  page: string; // English page; other languages use `pageLoc`
  pageLoc: string; // page that exists in es/el/sq
};

const OPTIONS: Option[] = [
  { id: "asis", en: "Sell my house as-is, fast", page: "/resources/sell-house-as-is", pageLoc: "/contact" },
  { id: "inherited", en: "Inherited or probate property", page: "/resources/sell-inherited-house", pageLoc: "/resources/probate-guide" },
  { id: "repairs", en: "House that needs repairs", page: "/resources/selling-house-needs-repairs", pageLoc: "/contact" },
  { id: "vacant", en: "Vacant house", page: "/resources/selling-vacant-house", pageLoc: "/contact" },
  { id: "rental", en: "Rental property", page: "/resources/sell-rental-property", pageLoc: "/services" },
  { id: "downsizing", en: "Downsizing or moving", page: "/resources/downsizing-your-home", pageLoc: "/resources/downsizing-your-home" },
  { id: "commercial", en: "Commercial property", page: "/investment-focus/commercial", pageLoc: "/projects" },
  { id: "exploring", en: "Not sure yet, just exploring", page: "/resources/homeowner-guides", pageLoc: "/resources/homeowner-guides" },
];

const copy = {
  en: {
    welcome: "Welcome to FAHOPROSO",
    labels: {
      asis: "Sell my house as-is, fast",
      inherited: "Inherited or probate property",
      repairs: "House that needs repairs",
      vacant: "Vacant house",
      rental: "Rental property",
      downsizing: "Downsizing or moving",
      commercial: "Commercial property",
      exploring: "Not sure yet, just exploring",
    },
    title: "What are you looking to sell?",
    intro: "Choose one or more. We will take you to the right page.",
    town: "Town or ZIP code of the property (optional)",
    townPlaceholder: "For example: Grand Rapids or 49503",
    show: "Show me",
    notNow: "Not now",
    pickOne: "Please choose at least one option.",
    followTitle: "Would you like us to help?",
    followText: "Leave your details and we will contact you. No obligation.",
    name: "Your name (optional)",
    phone: "Phone number",
    email: "Email",
    send: "Send my details",
    sending: "Sending...",
    noThanks: "No thanks",
    privacy: "We only use your details to contact you about your request.",
    privacyLink: "Privacy Policy",
    needContact: "Please enter a phone number or an email so we can reach you.",
    thanks: "Thank you! We will contact you soon.",
    error: "Sorry, that did not send. Please call us instead:",
    longTitle: "We are here to help you",
    longText:
      "You have been looking around for a while. If you have any questions about selling your house, please contact us. A real person will help you, with no pressure and no obligation.",
    callUs: "Call",
    orLeave: "Or leave your phone number and we will call you:",
    callBack: "Call me back",
    close: "Close",
  },
  es: {
    welcome: "Bienvenido a FAHOPROSO",
    labels: {
      asis: "Vender mi casa tal como está, rápido",
      inherited: "Propiedad heredada o en sucesión",
      repairs: "Casa que necesita reparaciones",
      vacant: "Casa vacía",
      rental: "Propiedad de alquiler",
      downsizing: "Reducir tamaño o mudarme",
      commercial: "Propiedad comercial",
      exploring: "Aún no estoy seguro, solo exploro",
    },
    title: "¿Qué desea vender?",
    intro: "Elija una o más opciones. Le llevaremos a la página adecuada.",
    town: "Ciudad o código postal de la propiedad (opcional)",
    townPlaceholder: "Por ejemplo: Grand Rapids o 49503",
    show: "Mostrarme",
    notNow: "Ahora no",
    pickOne: "Elija al menos una opción.",
    followTitle: "¿Le gustaría que le ayudemos?",
    followText: "Deje sus datos y nos pondremos en contacto. Sin compromiso.",
    name: "Su nombre (opcional)",
    phone: "Teléfono",
    email: "Correo electrónico",
    send: "Enviar mis datos",
    sending: "Enviando...",
    noThanks: "No, gracias",
    privacy: "Solo usamos sus datos para contactarle sobre su solicitud.",
    privacyLink: "Política de Privacidad",
    needContact: "Escriba un teléfono o un correo para poder contactarle.",
    thanks: "¡Gracias! Nos pondremos en contacto pronto.",
    error: "Lo sentimos, no se envió. Por favor llámenos:",
    longTitle: "Estamos aquí para ayudarle",
    longText:
      "Lleva un buen rato explorando. Si tiene preguntas sobre la venta de su casa, por favor contáctenos. Una persona real le ayudará, sin presión y sin compromiso.",
    callUs: "Llamar",
    orLeave: "O deje su teléfono y le llamaremos:",
    callBack: "Llámenme",
    close: "Cerrar",
  },
  el: {
    welcome: "Καλώς ήρθατε στη FAHOPROSO",
    labels: {
      asis: "Να πουλήσω το σπίτι μου ως έχει, γρήγορα",
      inherited: "Κληρονομημένο ακίνητο",
      repairs: "Σπίτι που χρειάζεται επισκευές",
      vacant: "Κενό σπίτι",
      rental: "Ακίνητο προς ενοικίαση",
      downsizing: "Μετακόμιση σε μικρότερο σπίτι",
      commercial: "Επαγγελματικό ακίνητο",
      exploring: "Δεν είμαι σίγουρος ακόμα, απλώς ψάχνω",
    },
    title: "Τι θέλετε να πουλήσετε;",
    intro: "Επιλέξτε μία ή περισσότερες. Θα σας πάμε στη σωστή σελίδα.",
    town: "Πόλη ή ταχυδρομικός κώδικας του ακινήτου (προαιρετικό)",
    townPlaceholder: "Για παράδειγμα: Grand Rapids ή 49503",
    show: "Δείξτε μου",
    notNow: "Όχι τώρα",
    pickOne: "Επιλέξτε τουλάχιστον μία επιλογή.",
    followTitle: "Θέλετε να σας βοηθήσουμε;",
    followText: "Αφήστε τα στοιχεία σας και θα επικοινωνήσουμε μαζί σας. Χωρίς δέσμευση.",
    name: "Το όνομά σας (προαιρετικό)",
    phone: "Τηλέφωνο",
    email: "Email",
    send: "Αποστολή στοιχείων",
    sending: "Αποστολή...",
    noThanks: "Όχι, ευχαριστώ",
    privacy: "Χρησιμοποιούμε τα στοιχεία σας μόνο για να επικοινωνήσουμε για το αίτημά σας.",
    privacyLink: "Πολιτική Απορρήτου",
    needContact: "Γράψτε ένα τηλέφωνο ή ένα email για να επικοινωνήσουμε.",
    thanks: "Ευχαριστούμε! Θα επικοινωνήσουμε σύντομα.",
    error: "Λυπούμαστε, δεν στάλθηκε. Παρακαλούμε καλέστε μας:",
    longTitle: "Είμαστε εδώ για να σας βοηθήσουμε",
    longText:
      "Εξερευνάτε για αρκετή ώρα. Αν έχετε ερωτήσεις για την πώληση του σπιτιού σας, επικοινωνήστε μαζί μας. Ένας πραγματικός άνθρωπος θα σας βοηθήσει, χωρίς πίεση και χωρίς δέσμευση.",
    callUs: "Κλήση",
    orLeave: "Ή αφήστε το τηλέφωνό σας και θα σας καλέσουμε:",
    callBack: "Καλέστε με",
    close: "Κλείσιμο",
  },
  sq: {
    welcome: "Mirë se vini në FAHOPROSO",
    labels: {
      asis: "Të shes shtëpinë ashtu siç është, shpejt",
      inherited: "Pronë e trashëguar",
      repairs: "Shtëpi që ka nevojë për riparime",
      vacant: "Shtëpi e zbrazët",
      rental: "Pronë me qira",
      downsizing: "Të lëviz në një shtëpi më të vogël",
      commercial: "Pronë komerciale",
      exploring: "Ende s'jam i sigurt, thjesht po shikoj",
    },
    title: "Çfarë dëshironi të shisni?",
    intro: "Zgjidhni një ose më shumë. Do t'ju çojmë te faqja e duhur.",
    town: "Qyteti ose kodi postar i pronës (opsionale)",
    townPlaceholder: "Për shembull: Grand Rapids ose 49503",
    show: "Më trego",
    notNow: "Jo tani",
    pickOne: "Zgjidhni të paktën një opsion.",
    followTitle: "Dëshironi t'ju ndihmojmë?",
    followText: "Lini të dhënat tuaja dhe do t'ju kontaktojmë. Pa detyrim.",
    name: "Emri juaj (opsional)",
    phone: "Telefoni",
    email: "Email",
    send: "Dërgo të dhënat",
    sending: "Duke dërguar...",
    noThanks: "Jo, faleminderit",
    privacy: "I përdorim të dhënat tuaja vetëm për t'ju kontaktuar rreth kërkesës suaj.",
    privacyLink: "Politika e Privatësisë",
    needContact: "Shkruani një telefon ose një email që të mund t'ju kontaktojmë.",
    thanks: "Faleminderit! Do t'ju kontaktojmë së shpejti.",
    error: "Na vjen keq, nuk u dërgua. Ju lutemi na telefononi:",
    longTitle: "Jemi këtu për t'ju ndihmuar",
    longText:
      "Keni kohë që po shikoni. Nëse keni pyetje për shitjen e shtëpisë tuaj, ju lutemi na kontaktoni. Një person real do t'ju ndihmojë, pa presion dhe pa detyrim.",
    callUs: "Telefono",
    orLeave: "Ose lini numrin tuaj dhe do t'ju telefonojmë:",
    callBack: "Më telefononi",
    close: "Mbyll",
  },
} as const;

function localeOf(pathname: string): Locale {
  const m = pathname.match(/^\/(es|el|sq)(\/|$)/);
  return (m ? m[1] : "en") as Locale;
}

function Head({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="pr-8">
      <span className="warm-badge">
        <Home className="h-6 w-6" />
      </span>
      <p className="mt-4 text-xs font-bold uppercase tracking-[0.22em] text-[#9c7a12]">{eyebrow}</p>
      <h2 className="mt-1 text-2xl font-bold leading-tight text-[#14213D]">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{text}</p>
    </div>
  );
}

const store = {
  get(kind: "session" | "local", key: string) {
    try {
      return (kind === "session" ? sessionStorage : localStorage).getItem(key);
    } catch {
      return null;
    }
  },
  set(kind: "session" | "local", key: string, value: string) {
    try {
      (kind === "session" ? sessionStorage : localStorage).setItem(key, value);
    } catch {
      /* private mode: pop-ups just may show again */
    }
  },
};

function recently(key: string, days: number) {
  const t = Number(store.get("local", key) || 0);
  return t > 0 && Date.now() - t < days * 86400000;
}

function anotherDialogOpen() {
  return !!document.querySelector('[role="dialog"], .exit-overlay');
}

function track(name: string, params: Record<string, string>) {
  const g = (window as unknown as { gtag?: (...a: unknown[]) => void }).gtag;
  g?.("event", name, params);
}

type Stage = "none" | "pick" | "follow" | "long";

export default function LeadCapture() {
  const pathname = usePathname();
  const router = useRouter();
  const locale = localeOf(pathname);
  const t = copy[locale];
  const prefix = locale === "en" ? "" : `/${locale}`;
  const onContact = /^(\/(es|el|sq))?\/(contact|free-bible)\/?$/.test(pathname);

  const [stage, setStage] = useState<Stage>("none");
  const [picked, setPicked] = useState<string[]>([]);
  const [town, setTown] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [done, setDone] = useState(false);
  const [failed, setFailed] = useState(false);
  const stageRef = useRef<Stage>("none");
  useEffect(() => {
    stageRef.current = stage;
  }, [stage]);

  const close = useCallback(
    (snooze: boolean) => {
      if (snooze) store.set("local", "fh_lead_snooze", String(Date.now()));
      setStage("none");
      setError("");
      setDone(false);
      setFailed(false);
    },
    []
  );

  // 1) Ask what they need once they have looked around a little.
  useEffect(() => {
    if (onContact) return;
    if (store.get("session", "fh_lead_step1")) return;
    if (recently("fh_lead_snooze", SNOOZE_DAYS) || recently("fh_lead_done", DONE_DAYS)) return;

    const start = Date.now();
    const check = () => {
      const waited = (Date.now() - start) / 1000;
      if (
        stageRef.current === "none" &&
        window.scrollY >= MIN_SCROLL_PX &&
        waited >= MIN_SECONDS_ON_PAGE &&
        !anotherDialogOpen()
      ) {
        store.set("session", "fh_lead_step1", "1");
        setStage("pick");
        track("lead_popup_shown", { step: "interest" });
        cleanup();
      }
    };
    const id = window.setInterval(check, 1000);
    window.addEventListener("scroll", check, { passive: true });
    const cleanup = () => {
      window.clearInterval(id);
      window.removeEventListener("scroll", check);
    };
    return cleanup;
  }, [pathname, onContact]);

  // 2) After 30 minutes of visible time on the site: a direct "we are here to help".
  useEffect(() => {
    if (store.get("session", "fh_lead_long") || recently("fh_lead_done", DONE_DAYS)) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      const total = Number(store.get("session", "fh_lead_seconds") || 0) + 10;
      store.set("session", "fh_lead_seconds", String(total));
      if (total >= LONG_VISIT_MINUTES * 60 && stageRef.current === "none" && !anotherDialogOpen()) {
        const onContactNow = /^(\/(es|el|sq))?\/(contact|free-bible)\/?$/.test(window.location.pathname);
        if (onContactNow) return;
        store.set("session", "fh_lead_long", "1");
        setStage("long");
        track("lead_popup_shown", { step: "long_visit" });
        window.clearInterval(id);
      }
    }, 10000);
    return () => window.clearInterval(id);
  }, []);

  // Escape closes
  useEffect(() => {
    if (stage === "none") return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && close(stage === "pick");
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [stage, close]);

  function toggle(id: string) {
    setError("");
    setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));
  }

  function showMe() {
    if (picked.length === 0) {
      setError(t.pickOne);
      return;
    }
    const first = OPTIONS.find((o) => picked.includes(o.id)) ?? OPTIONS[0];
    const target =
      locale === "en" ? first.page : `${prefix}${first.pageLoc}`;
    track("lead_interest_selected", { interests: picked.join(",") });
    store.set("session", "fh_lead_interest", picked.join(","));
    setStage("none");
    const here = pathname.replace(/\/$/, "");
    if (here !== target.replace(/\/$/, "")) router.push(target);
    // After they have had a moment on the page, ask if we can help further
    window.setTimeout(() => {
      if (stageRef.current === "none" && !anotherDialogOpen()) setStage("follow");
    }, 3000);
  }

  async function submit(event: FormEvent<HTMLFormElement>, kind: "follow" | "long") {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (String(data.get("_gotcha") || "").trim()) {
      setDone(true);
      return;
    }
    const phone = String(data.get("phone") || "").trim();
    const email = String(data.get("email") || "").trim();
    if (!phone && !email) {
      setError(t.needContact);
      return;
    }
    setError("");
    setBusy(true);
    const labels = OPTIONS.filter((o) => picked.includes(o.id)).map((o) => o.en);
    const out = new FormData();
    out.set(
      "_subject",
      kind === "follow"
        ? `Website visitor interest: ${labels.join(", ") || "not chosen"}`
        : "Website visitor asked for help (30+ minutes on the site)"
    );
    out.set("formType", kind === "follow" ? "Website visitor interest" : "Long-visit help request");
    out.set("interestedIn", labels.join(", ") || "(not chosen)");
    out.set("townOrZip", String(data.get("town") || town || "").trim() || "(not given)");
    out.set("name", String(data.get("name") || "").trim() || "(not given)");
    out.set("phone", phone || "(not given)");
    out.set("email", email || "(not given)");
    out.set("pageWhereAsked", window.location.href);
    out.set("language", locale);
    try {
      const res = await fetch(FORM_URL, {
        method: "POST",
        body: out,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        track("generate_lead", { event_label: kind === "follow" ? "Visitor interest" : "Long visit" });
        store.set("local", "fh_lead_done", String(Date.now()));
        setDone(true);
        window.setTimeout(() => close(false), 2600);
      } else {
        setFailed(true);
      }
    } catch {
      setFailed(true);
    } finally {
      setBusy(false);
    }
  }

  if (stage === "none") return null;

  const field =
    "warm-input mt-1 w-full px-3 py-2.5 text-slate-900 placeholder:text-slate-400";

  return (
    <div
      className="fixed inset-0 z-[3050] flex overflow-y-auto bg-[#3a2c12]/35 px-4 py-6 backdrop-blur-[3px]"
      onClick={() => close(stage === "pick")}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={stage === "pick" ? t.title : stage === "follow" ? t.followTitle : t.longTitle}
        onClick={(e) => e.stopPropagation()}
        className="warm-card relative m-auto w-full max-w-lg p-6 text-[#14213D] sm:p-8"
      >
        <button
          type="button"
          onClick={() => close(stage === "pick")}
          aria-label={t.close}
          className="absolute right-3 top-3 rounded-full bg-white p-2 text-slate-500 shadow-md transition hover:-translate-y-0.5 hover:text-[#14213D]"
        >
          <X className="h-5 w-5" />
        </button>

        {done ? (
          <div className="py-8 text-center">
            <span className="warm-badge mx-auto h-16 w-16"><CheckCircle2 className="h-9 w-9" /></span>
            <p className="mt-5 text-xl font-bold">{t.thanks}</p>
          </div>
        ) : stage === "pick" ? (
          <>
            <Head eyebrow={t.welcome} title={t.title} text={t.intro} />

            <div className="mt-5 grid gap-2 sm:grid-cols-2" role="group" aria-label={t.title}>
              {OPTIONS.map((o) => {
                const on = picked.includes(o.id);
                return (
                  <button
                    key={o.id}
                    type="button"
                    aria-pressed={on}
                    onClick={() => toggle(o.id)}
                    className="warm-opt px-4 py-3 text-left text-sm font-semibold"
                  >
                    {on ? "✓ " : ""}
                    {t.labels[o.id as keyof typeof t.labels]}
                  </button>
                );
              })}
            </div>

            <label className="mt-5 block text-sm font-semibold" htmlFor="lc-town">
              {t.town}
            </label>
            <input
              id="lc-town"
              value={town}
              onChange={(e) => setTown(e.target.value)}
              placeholder={t.townPlaceholder}
              autoComplete="postal-code"
              maxLength={80}
              className={field}
            />

            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}

            <div className="mt-6 flex items-center gap-3">
              <button
                type="button"
                onClick={showMe}
                className="warm-btn flex-1 px-4 py-3"
              >
                {t.show}
              </button>
              <button
                type="button"
                onClick={() => close(true)}
                className="px-3 py-3 text-sm font-medium text-slate-600 underline-offset-4 hover:text-[#14213D] hover:underline"
              >
                {t.notNow}
              </button>
            </div>
          </>
        ) : (
          <form onSubmit={(e) => submit(e, stage)} noValidate>
            <Head
              eyebrow={t.welcome}
              title={stage === "follow" ? t.followTitle : t.longTitle}
              text={stage === "follow" ? t.followText : t.longText}
            />

            {stage === "long" && (
              <>
                <a
                  href={PHONE_TEL}
                  className="warm-btn mt-5 flex items-center justify-center gap-2 px-4 py-3 text-lg"
                >
                  <Phone className="h-5 w-5" /> {t.callUs} {PHONE_TEXT}
                </a>
                <p className="mt-4 text-sm text-slate-600">{t.orLeave}</p>
              </>
            )}

            <input type="text" name="_gotcha" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />

            <label className="mt-4 block text-sm font-semibold" htmlFor="lc-name">
              {t.name}
            </label>
            <input id="lc-name" name="name" autoComplete="name" maxLength={100} className={field} />

            <label className="mt-3 block text-sm font-semibold" htmlFor="lc-phone">
              {t.phone}
            </label>
            <input id="lc-phone" name="phone" type="tel" inputMode="tel" autoComplete="tel" maxLength={40} className={field} />

            {stage === "follow" && (
              <>
                <label className="mt-3 block text-sm font-semibold" htmlFor="lc-email">
                  {t.email}
                </label>
                <input id="lc-email" name="email" type="email" autoComplete="email" maxLength={120} className={field} />

                <label className="mt-3 block text-sm font-semibold" htmlFor="lc-town2">
                  {t.town}
                </label>
                <input id="lc-town2" name="town" defaultValue={town} maxLength={80} className={field} />
              </>
            )}

            {error && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                {error}
              </p>
            )}
            {failed && (
              <p role="alert" className="mt-3 text-sm font-medium text-red-700">
                {t.error}{" "}
                <a href={PHONE_TEL} className="font-bold underline">
                  {PHONE_TEXT}
                </a>
              </p>
            )}

            <div className="mt-5 flex items-center gap-3">
              <button
                type="submit"
                disabled={busy}
                className="warm-btn flex-1 px-4 py-3"
              >
                {busy ? t.sending : stage === "follow" ? t.send : t.callBack}
              </button>
              <button
                type="button"
                onClick={() => close(false)}
                className="px-3 py-3 text-sm font-medium text-slate-600 underline-offset-4 hover:text-[#14213D] hover:underline"
              >
                {t.noThanks}
              </button>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-500">
              {t.privacy}{" "}
              <a href="/privacy" className="underline hover:text-[#14213D]">
                {t.privacyLink}
              </a>
            </p>
          </form>
        )}
      </div>
    </div>
  );
}
