import { Cases } from "@/components/Cases";
import { Experience } from "@/components/Experience";
import { Expertise } from "@/components/Expertise";
import { FooterCta } from "@/components/FooterCta";
import { Hero } from "@/components/Hero";
import { Navigation } from "@/components/Navigation";
import { Philosophy } from "@/components/Philosophy";
import { Preloader } from "@/components/Preloader";
import { SmoothScroll } from "@/components/SmoothScroll";

export default function Page() {
  return (
    <>
      <a
        href="#contenu"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[80] focus:rounded-full focus:bg-paper focus:px-4 focus:py-2 focus:text-sm focus:text-ink"
      >
        Aller au contenu
      </a>
      <Preloader />
      <Experience />
      <div className="vignette" aria-hidden="true" />
      <SmoothScroll>
        <Navigation />
        <main id="contenu">
          <Hero />
          <Philosophy />
          <Expertise />
          <Cases />
        </main>
        <FooterCta />
      </SmoothScroll>
    </>
  );
}
