"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import SectionReveal from "./SectionReveal";

export default function Footer() {
    return (
        <footer className="bg-background border-t border-foreground/5 py-32 px-6 md:px-12 lg:px-20 overflow-x-hidden">
            <div className="max-w-[1700px] mx-auto">
                <div className="flex flex-col items-center text-center">
                    <SectionReveal>
                        <div className="relative w-32 h-32 md:w-40 md:h-40 mb-12">
                            <Image
                                src="/images/logo.jpg"
                                alt="Jevixel Studio"
                                fill
                                className="object-contain invert mix-blend-multiply"
                            />
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.2}>
                        <div className="flex flex-wrap justify-center gap-x-12 gap-y-6 mb-16">
                            {[
                                { label: "Home", href: "/" },
                                { label: "Portfolio", href: "/portfolio" },
                                { label: "About", href: "/about" },
                                { label: "Contact", href: "/contact" },
                            ].map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className="font-body text-[10px] tracking-mega-wide uppercase text-warm-gray hover:text-foreground transition-colors duration-500"
                                >
                                    {link.label}
                                </Link>
                            ))}
                        </div>
                    </SectionReveal>

                    <SectionReveal delay={0.4}>
                        <div className="w-full max-w-lg h-[1px] bg-foreground/5 mb-16 mx-auto" />
                        <div className="flex flex-col md:flex-row items-center justify-between w-full text-[9px] tracking-ultra-wide uppercase text-warm-gray/60 font-light">
                            <p>© {new Date().getFullYear()} Jevixel Studio. All Rights Reserved.</p>
                            <div className="flex items-center gap-8 mt-6 md:mt-0">
                                <a href="https://instagram.com/jevixelstudio" target="_blank" rel="noopener noreferrer" className="hover:text-foreground">Instagram</a>
                                <span>Tasikmalaya, Indonesia</span>
                            </div>
                        </div>
                    </SectionReveal>
                </div>
            </div>
        </footer>
    );
}
