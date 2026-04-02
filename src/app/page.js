"use client";

import Image from "next/image";
import Link from "next/link";
import Hero from "../components/Hero";
import PortfolioGrid from "../components/PortfolioGrid";
import SectionReveal from "../components/SectionReveal";

export default function Home() {
  return (
    <div className="bg-background overflow-x-hidden">
      {/* ═══ Hero Section ═══ */}
      <Hero />

      {/* ═══ Section 1: Classic Editorial Reveal ═══ */}
      <section className="py-40 md:py-60 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1700px] mx-auto">
          <SectionReveal>
            <div className="flex flex-col items-center">
              <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-12">
                Wedding Photography
              </span>
              <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter leading-[0.85] text-center mb-20 max-w-5xl">
                Jevixel Studio <br />
                <span className="italic font-light lowercase text-4xl md:text-6xl lg:text-7xl">
                  Photography & Videography
                </span>
              </h2>
            </div>
          </SectionReveal>

          {/* Staggered Row 1: CLASSIC */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 items-center mt-20">
            <div className="lg:col-span-7">
              <SectionReveal direction="right">
                <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden img-hover-zoom">
                  <Image
                    src="/images/hero2.jpg"
                    alt="Classic Wedding Photography"
                    fill
                    className="object-cover"
                    sizes="60vw"
                  />
                </div>
              </SectionReveal>
            </div>
            <div className="lg:col-span-5 flex flex-col items-start lg:pl-12">
              <SectionReveal delay={0.3}>
                <h3 className="font-heading text-6xl md:text-8xl uppercase tracking-tighter mb-8 text-foreground/10">
                  CLASSIC
                </h3>
                <p className="font-body text-sm md:text-base text-warm-gray leading-relaxed max-w-sm">
                  Capturing timeless moments with a focus on elegance and natural light. Our classic approach ensures your memories remain as vivid as the day they were created.
                </p>
                <div className="w-12 h-[1px] bg-warm-beige mt-10" />
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Section 2: TIMELESS (Inverted) ═══ */}
      <section className="pb-40 md:pb-60 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1700px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20 items-center">
            <div className="lg:col-span-5 order-2 lg:order-1 flex flex-col items-end lg:pr-12 text-right">
              <SectionReveal delay={0.2} direction="right">
                <h3 className="font-heading text-6xl md:text-8xl uppercase tracking-tighter mb-8 text-foreground/10">
                  TIMELESS
                </h3>
                <p className="font-body text-sm md:text-base text-warm-gray leading-relaxed max-w-sm">
                  Beyond trends. We create imagery that feels relevant today and remains a treasure for generations to come. Authentic, emotional, and soulful.
                </p>
                <div className="w-12 h-[1px] bg-warm-beige mt-10 ml-auto" />
              </SectionReveal>
            </div>
            <div className="lg:col-span-7 order-1 lg:order-2">
              <SectionReveal direction="left">
                <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden img-hover-zoom">
                  <Image
                    src="/images/hero3.jpg"
                    alt="Timeless Moments"
                    fill
                    className="object-cover"
                    sizes="60vw"
                  />
                </div>
              </SectionReveal>
            </div>
          </div>
        </div>
      </section>

      {/* ═══ Section 3: THE GRAND STORY ═══ */}
      <section className="pb-40 md:pb-60 px-6 md:px-12 lg:px-20">
        <div className="max-w-[1700px] mx-auto">
          <SectionReveal>
            <div className="text-center mb-24 flex flex-col items-center">
              <h3 className="font-heading text-7xl md:text-9xl uppercase tracking-tighter text-foreground/5 leading-none">
                THE GRAND STORY
              </h3>
              <div className="w-[1px] h-32 bg-warm-beige/30 mt-12" />
            </div>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 md:gap-24 mt-20">
            <SectionReveal delay={0.2}>
              <div className="relative aspect-[3/4] overflow-hidden img-hover-zoom">
                <Image
                  src="/images/portfolio/wedding/cover.jpg"
                  alt="Wedding Story"
                  fill
                  className="object-cover"
                  sizes="45vw"
                />
              </div>
            </SectionReveal>
            <SectionReveal delay={0.4}>
              <div className="relative aspect-[3/4] overflow-hidden img-hover-zoom md:mt-40">
                <Image
                  src="/images/portfolio/prewedding/cover.jpg"
                  alt="Pre-wedding Story"
                  fill
                  className="object-cover"
                  sizes="45vw"
                />
              </div>
            </SectionReveal>
          </div>

          <div className="mt-40 text-center">
            <SectionReveal>
              <Link
                href="/portfolio"
                className="inline-block font-body text-[11px] tracking-[0.4em] uppercase py-5 px-16 border border-foreground/10 hover:border-foreground hover:bg-foreground hover:text-white transition-all duration-700"
              >
                Explore More
              </Link>
            </SectionReveal>
          </div>
        </div>
      </section>
    </div>
  );
}
