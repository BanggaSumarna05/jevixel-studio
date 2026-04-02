"use client";

import React from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import SectionReveal from "./SectionReveal";
import { portfolioProjects } from "@/data/portfolioData";

export default function PortfolioGrid() {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-24 md:gap-y-40">
            {portfolioProjects.map((project, index) => (
                <SectionReveal key={project.slug} delay={index * 0.1}>
                    <div
                        className={`group flex flex-col ${index % 2 === 1 ? "md:mt-40" : ""
                            }`}
                    >
                        <Link href={`/portfolio/${project.slug}`}>
                            <div className="relative aspect-[4/5] md:aspect-[3/4] overflow-hidden bg-cream/30">
                                <Image
                                    src={project.coverImage}
                                    alt={project.title}
                                    fill
                                    className="object-cover transition-transform duration-1000 ease-[0.22, 1, 0.36, 1] group-hover:scale-105"
                                    sizes="(max-width: 768px) 100vw, 45vw"
                                />

                                {/* Overlay Text on Hover - Minimal like Tatiana's */}
                                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-700 flex flex-col items-center justify-center text-white opacity-0 group-hover:opacity-100">
                                    <p className="font-body text-[10px] tracking-mega-wide uppercase mb-4 translate-y-4 group-hover:translate-y-0 transition-transform duration-700">
                                        {project.location}
                                    </p>
                                    <h3 className="font-heading text-4xl md:text-5xl uppercase tracking-tighter translate-y-4 group-hover:translate-y-0 transition-transform duration-700 delay-100">
                                        {project.title}
                                    </h3>
                                    <div className="w-12 h-[1px] bg-white mt-8 opacity-0 group-hover:opacity-100 transition-all duration-1000 delay-300 translate-y-4 group-hover:translate-y-0" />
                                </div>
                            </div>

                            {/* Text Below (Visible by default) */}
                            <div className="mt-8 flex flex-col items-start px-2 md:px-0">
                                <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-3">
                                    {project.category || "Wedding Gallery"}
                                </span>
                                <h4 className="font-heading text-2xl md:text-3xl uppercase tracking-tight group-hover:text-warm-gray transition-colors duration-500">
                                    {project.title}
                                </h4>
                            </div>
                        </Link>
                    </div>
                </SectionReveal>
            ))}
        </div>
    );
}
