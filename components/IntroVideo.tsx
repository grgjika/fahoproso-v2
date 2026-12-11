"use client";

import { useState } from "react";
import Link from "next/link";
import { Check, Phone, Play } from "lucide-react";

/**
 * "Meet us" video on the home page. Hidden until a video is set below.
 *
 * Option 1 (recommended): upload the video to YouTube (public or unlisted) and
 *   paste its ID below (the part after "v=" in the link, or after youtu.be/).
 *   The page then loads only a still picture; the video itself (and anything
 *   from YouTube) loads when the visitor taps play, so the page stays fast.
 * Option 2: put a compressed .mp4 in /public/videos/ and set VIDEO_FILE.
 */
const YOUTUBE_ID = "";
const VIDEO_FILE = ""; // e.g. "/videos/intro.mp4"
const POSTER = ""; // optional picture before play, e.g. "/images/intro-poster.jpg"
const UPLOAD_DATE = ""; // e.g. "2026-12-20", lets Google list the video in search

type Locale = "en" | "es" | "el" | "sq";

const copy = {
  en: {
    eyebrow: "Meet us",
    title: "Hear it from us, in person",
    text: "No script and no pressure. Watch a short message about who we are, how we work, and how we help homeowners across West Michigan.",
    points: ["Honest, straightforward answers", "Fair cash offers, any condition", "No pressure and no obligation"],
    play: "Play the video",
    offer: "Get my cash offer",
    call: "Call",
    videoTitle: "A message from FAHOPROSO",
  },
  es: {
    eyebrow: "Conózcanos",
    title: "Escúchelo de nosotros, en persona",
    text: "Sin guion y sin presión. Vea un breve mensaje sobre quiénes somos, cómo trabajamos y cómo ayudamos a los propietarios en el oeste de Michigan.",
    points: ["Respuestas honestas y directas", "Ofertas justas en efectivo, en cualquier condición", "Sin presión y sin compromiso"],
    play: "Reproducir el video",
    offer: "Quiero mi oferta en efectivo",
    call: "Llamar",
    videoTitle: "Un mensaje de FAHOPROSO",
  },
  el: {
    eyebrow: "Γνωρίστε μας",
    title: "Ακούστε το από εμάς, αυτοπροσώπως",
    text: "Χωρίς σενάριο και χωρίς πίεση. Δείτε ένα σύντομο μήνυμα για το ποιοι είμαστε, πώς δουλεύουμε και πώς βοηθάμε τους ιδιοκτήτες στο δυτικό Michigan.",
    points: ["Ειλικρινείς και ξεκάθαρες απαντήσεις", "Δίκαιες προσφορές τοις μετρητοίς, σε κάθε κατάσταση", "Χωρίς πίεση και χωρίς δέσμευση"],
    play: "Αναπαραγωγή βίντεο",
    offer: "Θέλω την προσφορά μου",
    call: "Κλήση",
    videoTitle: "Ένα μήνυμα από τη FAHOPROSO",
  },
  sq: {
    eyebrow: "Na njihni",
    title: "Dëgjojeni nga ne, personalisht",
    text: "Pa skenar dhe pa presion. Shikoni një mesazh të shkurtër se kush jemi, si punojmë dhe si ndihmojmë pronarët në West Michigan.",
    points: ["Përgjigje të ndershme dhe të drejtpërdrejta", "Oferta të drejta me para në dorë, në çdo gjendje", "Pa presion dhe pa detyrim"],
    play: "Luaj videon",
    offer: "Dua ofertën time",
    call: "Telefono",
    videoTitle: "Një mesazh nga FAHOPROSO",
  },
} as const;

export default function IntroVideo({ locale = "en" }: { locale?: Locale }) {
  const t = copy[locale];
  const [playing, setPlaying] = useState(false);
  if (!YOUTUBE_ID && !VIDEO_FILE) return null;

  const prefix = locale === "en" ? "" : `/${locale}`;
  const poster = POSTER || (YOUTUBE_ID ? `https://i.ytimg.com/vi/${YOUTUBE_ID}/hqdefault.jpg` : "");

  const schema =
    UPLOAD_DATE && (YOUTUBE_ID || VIDEO_FILE)
      ? {
          "@context": "https://schema.org",
          "@type": "VideoObject",
          name: "FAHOPROSO: who we are and how we help homeowners",
          description:
            "A personal message from FAHOPROSO about how we buy houses in Grand Rapids and across Michigan and how we treat the people we work with.",
          thumbnailUrl: poster.startsWith("http") ? poster : `https://www.fahoproso.com${poster}`,
          uploadDate: UPLOAD_DATE,
          ...(YOUTUBE_ID
            ? { embedUrl: `https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}` }
            : { contentUrl: `https://www.fahoproso.com${VIDEO_FILE}` }),
        }
      : null;

  return (
    <section className="bg-gradient-to-b from-[#fff6df] to-white py-16">
      {schema && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      )}
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="relative aspect-video overflow-hidden rounded-3xl border border-[#f0e6c8] bg-[#14213D] shadow-[0_8px_0_#e8dcb4,0_34px_50px_-24px_rgba(20,33,61,0.55)]">
          {playing && YOUTUBE_ID ? (
            <iframe
              className="absolute inset-0 h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${YOUTUBE_ID}?autoplay=1&rel=0&modestbranding=1&cc_load_policy=1`}
              title={t.videoTitle}
              allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
              allowFullScreen
            />
          ) : VIDEO_FILE ? (
            <video
              className="absolute inset-0 h-full w-full object-cover"
              src={VIDEO_FILE}
              poster={POSTER || undefined}
              controls
              playsInline
              preload="none"
              aria-label={t.videoTitle}
            />
          ) : (
            <button
              type="button"
              onClick={() => setPlaying(true)}
              aria-label={t.play}
              className="group absolute inset-0 h-full w-full"
            >
              {poster && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={poster} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
              )}
              <span className="absolute inset-0 bg-gradient-to-t from-black/35 to-transparent" />
              <span className="warm-badge absolute left-1/2 top-1/2 h-20 w-20 -translate-x-1/2 -translate-y-1/2 transition group-hover:scale-110">
                <Play className="ml-1 h-9 w-9 fill-[#14213D]" />
              </span>
            </button>
          )}
        </div>

        <div>
          <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#9c7a12]">{t.eyebrow}</p>
          <h2 className="mt-3 text-3xl font-bold leading-tight text-[#14213D] md:text-4xl">{t.title}</h2>
          <p className="mt-4 text-lg leading-8 text-slate-600">{t.text}</p>
          <ul className="mt-5 space-y-2">
            {t.points.map((p) => (
              <li key={p} className="flex items-start gap-3 font-medium text-slate-800">
                <Check className="mt-0.5 h-5 w-5 shrink-0 text-[#9c7a12]" />
                {p}
              </li>
            ))}
          </ul>
          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Link href={`${prefix}/contact`} className="warm-btn px-6 py-3">
              {t.offer}
            </Link>
            <a
              href="tel:+16162754443"
              className="flex items-center gap-2 rounded-[14px] border-2 border-[#14213D] px-5 py-3 font-bold text-[#14213D] transition hover:bg-[#14213D] hover:text-white"
            >
              <Phone className="h-4 w-4" /> {t.call} (616) 275-4443
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
