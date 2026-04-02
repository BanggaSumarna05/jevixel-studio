"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import SectionReveal from "@/components/SectionReveal";
import ContactForm from "@/components/ContactForm";

export default function ContactPage() {
    return (
        <div className="bg-background pt-40 md:pt-60 overflow-x-hidden">
            {/* ═══ Header ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-32">
                <div className="max-w-[1700px] mx-auto">
                    <SectionReveal>
                        <div className="flex flex-col items-start lg:w-2/3">
                            <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-12">
                                Connect With Us
                            </span>
                            <h1 className="font-heading text-6xl md:text-8xl lg:text-9xl uppercase tracking-tighter leading-[0.8] mb-8">
                                CONTACT <br />
                                <span className="italic font-light lowercase text-5xl md:text-8xl lg:text-9xl">Us</span>
                            </h1>
                            <p className="font-heading italic text-xl md:text-2xl text-warm-gray max-w-xl mt-8">
                                To preserve the quality and intention behind every story, we take on a limited number of projects each year.
                            </p>
                        </div>
                    </SectionReveal>
                </div>
            </section>

            {/* ═══ Contact Form & Info ═══ */}
            <section className="px-6 md:px-12 lg:px-20 pb-40 md:pb-60">
                <div className="max-w-[1700px] mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-20">
                        {/* Form */}
                        <div className="lg:col-span-7">
                            <SectionReveal delay={0.2}>
                                <h3 className="font-heading text-3xl md:text-4xl uppercase tracking-tight mb-16 underline underline-offset-[12px] decoration-1 decoration-foreground/10">
                                    Send a Message
                                </h3>
                                <ContactForm />
                            </SectionReveal>
                        </div>

                        {/* Info */}
                        <div className="lg:col-span-5 lg:pl-12">
                            <SectionReveal delay={0.4}>
                                <div className="space-y-16 text-foreground">
                                    {/* Location */}
                                    <div>
                                        <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-6 block">
                                            Location
                                        </span>
                                        <p className="font-heading text-2xl md:text-3xl uppercase tracking-tight">
                                            Tasikmalaya
                                        </p>
                                        <p className="font-body text-sm text-warm-gray mt-2">
                                            West Java, Indonesia
                                        </p>
                                    </div>

                                    {/* Hours */}
                                    <div>
                                        <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-6 block">
                                            Opening Hours
                                        </span>
                                        <p className="font-heading text-2xl md:text-3xl uppercase tracking-tight">
                                            09:00 — 21:00
                                        </p>
                                        <p className="font-body text-sm text-warm-gray mt-2">
                                            Monday to Saturday
                                        </p>
                                    </div>

                                    {/* Social */}
                                    <div>
                                        <span className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-6 block">
                                            Social
                                        </span>
                                        <a
                                            href="https://instagram.com/jevixelstudio"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            className="font-heading text-2xl md:text-3xl uppercase tracking-tight flex items-center gap-4 hover:text-warm-beige transition-colors duration-500 group"
                                        >
                                            Instagram
                                            <svg
                                                className="w-5 h-5 transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1"
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            >
                                                <path d="M7 17L17 7M17 7H7M17 7V17" />
                                            </svg>
                                        </a>
                                    </div>
                                </div>
                            </SectionReveal>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
