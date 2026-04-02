"use client";

import React from "react";
import SectionReveal from "@/components/SectionReveal";
import PortfolioGrid from "@/components/PortfolioGrid";

export default function PortfolioPage() {
    return (
        <div className="bg-background pt-40 md:pt-60 overflow-x-hidden">
            {/* ═══ Header ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-32">
                <div className="max-w-[1700px] mx-auto">
                    <SectionReveal>
                        <div className="flex flex-col items-start lg:w-2/3">
                            <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-12">
                                Real Weddings & Stories
                            </span>
                            <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.8] mb-8">
                                PORT <br />
                                <span className="italic font-light lowercase text-5xl md:text-8xl lg:text-9xl">Folio</span>
                            </h1>
                            <p className="font-heading italic text-xl md:text-2xl text-warm-gray max-w-xl mt-8">
                                A collection of honest, soulful, and beautiful moments from around the world.
                            </p>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* ═══ Work Grid ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-40 md:pb-60">
                <div className="max-w-[1700px] mx-auto">
                    <PortfolioGrid />
                </div>
            </section>
        </div>
    );
}
