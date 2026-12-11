import Link from "next/link";
import { BookOpen } from "lucide-react";
import { bibleCopy, bibleHref, type BibleLocale } from "@/components/bibleCopy";

/**
 * Warm, raised band that invites visitors to read our mission and request a
 * free Bible. "band" is the slim version shown above the footer on every page;
 * "section" is the larger version used at the bottom of the Resources pages.
 */
export default function BibleBanner({
  locale = "en",
  variant = "band",
}: {
  locale?: BibleLocale;
  variant?: "band" | "section";
}) {
  const c = bibleCopy[locale].band;

  if (variant === "section") {
    return (
      <section className="bg-gradient-to-b from-white to-[#fff6df] py-20">
        <div className="mx-auto max-w-4xl px-6">
          <div className="warm-card px-8 py-12 text-center sm:px-14">
            <span className="warm-badge mx-auto h-16 w-16">
              <BookOpen className="h-8 w-8" />
            </span>
            <p className="mt-6 text-xs font-bold uppercase tracking-[0.24em] text-[#9c7a12]">
              {c.text}
            </p>
            <h2 className="mt-3 text-3xl font-bold text-[#14213D] md:text-4xl">{c.title}</h2>
            <Link
              href={bibleHref(locale)}
              className="warm-btn mt-8 inline-flex items-center px-8 py-4"
            >
              {c.button}
            </Link>
          </div>
        </div>
      </section>
    );
  }

  return (
    <div className="bg-gradient-to-r from-[#fff6df] via-white to-[#fff6df] px-6 py-6">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 text-center sm:flex-row sm:justify-between sm:text-left">
        <div className="flex items-center gap-4">
          <span className="warm-badge shrink-0">
            <BookOpen className="h-6 w-6" />
          </span>
          <div>
            <p className="font-bold text-[#14213D]">{c.title}</p>
            <p className="text-sm text-slate-600">{c.text}</p>
          </div>
        </div>
        <Link href={bibleHref(locale)} className="warm-btn shrink-0 px-6 py-3 text-sm">
          {c.button}
        </Link>
      </div>
    </div>
  );
}
