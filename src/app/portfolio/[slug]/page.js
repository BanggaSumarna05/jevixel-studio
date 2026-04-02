"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import GalleryViewer from "@/components/GalleryViewer";
import { portfolioProjects } from "@/data/portfolioData";

export default function ProjectGallery({ params }) {
    const project = portfolioProjects.find((p) => p.slug === params.slug);

    if (!project) return null;

    // Find next project for navigation
    const currentIndex = portfolioProjects.findIndex((p) => p.slug === params.slug);
    const nextProject = portfolioProjects[(currentIndex + 1) % portfolioProjects.length];

    return (
        <div className="bg-background pt-40 md:pt-60 overflow-x-hidden">
            {/* ═══ Header ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-32 border-b border-foreground/5 mb-32">
                <div className="max-w-[1700px] mx-auto">
                    <SectionReveal>
                        <div className="flex flex-col items-start lg:w-2/3">
                            <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-12">
                                {project.location} — {project.category || "Wedding"}
                            </span>
                            <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.8] mb-8">
                                {project.title.split(" ")[0]} <br />
                                <span className="italic font-light lowercase text-5xl md:text-8xl lg:text-9xl">
                                    {project.title.split(" ").slice(1).join(" ")}
                                </span>
                            </h1>
                            <p className="font-heading italic text-xl md:text-2xl text-warm-gray max-w-xl mt-8">
                                {project.description}
                            </p>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* ═══ Gallery Viewer ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-40">
                <div className="max-w-[1700px] mx-auto">
                    <GalleryViewer images={project.gallery} />
                </div>
            </section>

            {/* ═══ Navigation ═══ */}
            <section className="border-t border-foreground/5 py-40 md:py-60 px-6 md:px-12 lg:px-20">
                <div className="max-w-[1700px] mx-auto text-center">
                    <SectionReveal>
                        <span className="font-body text-[10px] tracking-mega-wide uppercase text-warm-gray mb-12 block">
                            Up Next
                        </span>
                        <Link href={`/portfolio/${nextProject.slug}`} className="group inline-block">
                            <h2 className="font-heading text-5xl md:text-7xl lg:text-8xl uppercase tracking-tighter transition-all duration-700 group-hover:tracking-normal group-hover:text-warm-beige">
                                {nextProject.title}
                            </h2>
                            <div className="w-12 h-[1px] bg-warm-beige mx-auto mt-12 opacity-0 group-hover:opacity-100 transition-all duration-700 delay-300" />
                        </Link>
                    </SectionReveal>
                </div>
            </section>
        </div>
    );
}
