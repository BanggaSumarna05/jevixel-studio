"use client";

import Image from "next/image";
import SectionReveal from "../../components/SectionReveal";
import { motion } from "framer-motion";

export default function AboutPage() {
    return (
        <div className="bg-background pt-40 md:pt-60 overflow-x-hidden">
            {/* ═══ Header ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-32">
                <div className="max-w-[1700px] mx-auto">
                    <SectionReveal>
                        <div className="flex flex-col items-start">
                            <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-12">
                                The Story Behind the Lens
                            </span>
                            <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.8] mb-12">
                                ABOUT
                            </h1>
                            <div className="w-24 h-[1px] bg-warm-beige" />
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* ═══ Portrait Section ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-40 md:pb-60">
                <div className="max-w-[1700px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-24 items-start">
                        <div className="lg:col-span-8">
                            <SectionReveal>
                                <div className="relative aspect-[4/5] md:aspect-[16/10] overflow-hidden img-hover-zoom">
                                    <Image
                                        src="/images/aboutme.jpg"
                                        alt="Jevixel Studio Photographer"
                                        fill
                                        className="object-cover"
                                        sizes="70vw"
                                    />
                                </div>
                            </SectionReveal>
                        </div>
                        <div className="lg:col-span-4 lg:pt-20">
                            <SectionReveal delay={0.3}>
                                <h2 className="font-heading text-3xl md:text-4xl uppercase tracking-tight mb-8">
                                    wedding photography is where love and time meet
                                </h2>
                                <div className="space-y-6 font-body text-sm text-warm-gray leading-relaxed">
                                    <p>
                                        Jevixel Studio is a luxury photography and videography studio based in Tasikmalaya, Indonesia. We specialize in capturing refined and timeless wedding photography for international couples worldwide.
                                    </p>
                                    <p>
                                        Our approach is documentary-led, focusing on the honest, soulful moments that make your celebration unique. We believe in mutual trust and a creative process that honors your story.
                                    </p>
                                </div>
                            </SectionReveal>
                        </div>
                    </div>
                </div>
            </section>

            {/* ═══ FAQ SECTION (Strictly like Tatiana's) ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-40 md:pb-60">
                <div className="max-w-[1700px] mx-auto">
                    <SectionReveal>
                        <h2 className="font-heading text-5xl md:text-7xl uppercase tracking-tighter mb-20">
                            FAQ
                        </h2>
                    </SectionReveal>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-x-20 gap-y-12">
                        {[
                            {
                                q: "How would you describe your style?",
                                a: "A blend of documentary and editorial. We focus on authentic emotions and cinematic compositions that feel like film.",
                            },
                            {
                                q: "What will it be like having you at our wedding?",
                                a: "Discreet and professional. We aim to be part of your day, capturing moments as they unfold naturally without intruding.",
                            },
                            {
                                q: "Where are you based? Do you travel?",
                                a: "Based in Tasikmalaya, Indonesia. Available for destination weddings and international sessions worldwide.",
                            },
                            {
                                q: "How will we receive our photos?",
                                a: "All curated high-resolution images are delivered via a private online gallery, accessible anywhere in the world.",
                            },
                        ].map((faq, i) => (
                            <SectionReveal key={i} delay={i * 0.1}>
                                <div className="border-t border-foreground/10 pt-8 group cursor-default">
                                    <h4 className="font-heading text-xl uppercase tracking-tight mb-4 group-hover:text-warm-beige transition-colors duration-500">
                                        {faq.q}
                                    </h4>
                                    <p className="font-body text-sm text-warm-gray leading-relaxed">
                                        {faq.a}
                                    </p>
                                </div>
                            </SectionReveal>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}
