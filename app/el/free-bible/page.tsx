import type { Metadata } from "next";

import Navbar from "@/components/Navbar";
import FreeBible from "@/components/FreeBible";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";
import { bibleCopy } from "@/components/bibleCopy";

export const metadata: Metadata = {
  title: bibleCopy.el.meta.title,
  description: bibleCopy.el.meta.description,
  alternates: {
    canonical: "https://www.fahoproso.com/el/free-bible/",
    languages: {
      "en-US": "https://www.fahoproso.com/free-bible/",
      "x-default": "https://www.fahoproso.com/free-bible/",
      "es-US": "https://www.fahoproso.com/es/free-bible/",
      "el-GR": "https://www.fahoproso.com/el/free-bible/",
      sq: "https://www.fahoproso.com/sq/free-bible/",
    },
  },
};

export default function FreeBiblePageEL() {
  return (
    <>
      <Navbar locale="el" />

      <main id="main" className="pt-24">
        <FreeBible locale="el" />
      </main>

      <Footer locale="el" />
      <ScrollToTop />
    </>
  );
}
