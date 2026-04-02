"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";

const navLinks = [
    { href: "/", label: "Home" },
    { href: "/portfolio", label: "Portfolio" },
    { href: "/about", label: "About" },
    { href: "/contact", label: "Contact" },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 50);
        };
        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        setMobileMenuOpen(false);
    }, [pathname]);

    useEffect(() => {
        if (mobileMenuOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }
        return () => {
            document.body.style.overflow = "";
        };
    }, [mobileMenuOpen]);

    const isHome = pathname === "/";
    const navBg = scrolled || !isHome;
    const textColor = navBg ? "text-foreground" : "text-white";
    const logoColor = navBg ? "text-foreground" : "text-white";
    const hamburgerColor = navBg ? "bg-foreground" : "bg-white";

    return (
        <>
            <motion.nav
                initial={{ y: -20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
                className={`fixed top-0 left-0 w-full z-50 transition-all duration-1000 ease-in-out ${navBg
                    ? "bg-white/90 backdrop-blur-sm py-4 md:py-6 border-b border-foreground/5"
                    : "bg-transparent py-6 md:py-10"
                    }`}
            >
                <div className="max-w-[1700px] mx-auto px-6 md:px-12">
                    <div className="flex items-center justify-between">
                        {/* Logo Left */}
                        <Link href="/" className="z-[60] flex items-center">
                            <div className="relative w-12 h-12 md:w-16 md:h-16">
                                <Image
                                    src="/images/logo.jpg"
                                    alt="Jevixel Studio Logo"
                                    fill
                                    className={`object-contain transition-all duration-700 ${navBg ? "invert mix-blend-multiply" : "mix-blend-screen"}`}
                                    priority
                                />
                            </div>
                        </Link>

                        {/* Desktop Navigation Centered/Right */}
                        <div className="hidden md:flex items-center gap-10 lg:gap-14">
                            {navLinks.map((link) => (
                                <Link
                                    key={link.href}
                                    href={link.href}
                                    className={`relative font-body text-[10px] tracking-ultra-wide uppercase ${textColor} transition-all duration-700 hover:opacity-40 group font-light`}
                                >
                                    {link.label}
                                    <span
                                        className={`absolute -bottom-2 left-1/2 -translate-x-1/2 h-[1px] bg-current transition-all duration-700 ${pathname === link.href ? "w-4" : "w-0 group-hover:w-4"
                                            }`}
                                    />
                                </Link>
                            ))}
                        </div>

                        {/* Mobile Hamburger */}
                        <button
                            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                            className="md:hidden flex flex-col items-end gap-[5px] p-2 z-[60]"
                            aria-label="Toggle menu"
                        >
                            <motion.span
                                animate={
                                    mobileMenuOpen
                                        ? { rotate: 45, y: 7, backgroundColor: "#1A1A1A" }
                                        : { rotate: 0, y: 0 }
                                }
                                className={`block h-[1px] w-6 ${hamburgerColor} transition-colors duration-500`}
                            />
                            <motion.span
                                animate={mobileMenuOpen ? { opacity: 0 } : { opacity: 1 }}
                                className={`block h-[1px] w-4 ${hamburgerColor} transition-colors duration-500`}
                            />
                            <motion.span
                                animate={
                                    mobileMenuOpen
                                        ? { rotate: -45, y: -7, backgroundColor: "#1A1A1A" }
                                        : { rotate: 0, y: 0 }
                                }
                                className={`block h-[1px] w-6 ${hamburgerColor} transition-colors duration-500`}
                            />
                        </button>
                    </div>
                </div>
            </motion.nav>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.5 }}
                        className="fixed inset-0 z-[55] bg-white flex flex-col items-center justify-center"
                    >
                        <nav className="flex flex-col items-center gap-10">
                            {navLinks.map((link, i) => (
                                <motion.div
                                    key={link.href}
                                    initial={{ opacity: 0, y: 30 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    exit={{ opacity: 0, y: -20 }}
                                    transition={{ delay: i * 0.1, duration: 0.5 }}
                                >
                                    <Link
                                        href={link.href}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`font-heading text-3xl tracking-editorial uppercase ${pathname === link.href
                                            ? "text-dark-charcoal"
                                            : "text-warm-gray"
                                            } hover:text-dark-charcoal transition-colors duration-300`}
                                    >
                                        {link.label}
                                    </Link>
                                </motion.div>
                            ))}
                        </nav>

                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 0.5, duration: 0.5 }}
                            className="absolute bottom-12 text-center"
                        >
                            <a
                                href="https://instagram.com/jevixelstudio"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray hover:text-dark-charcoal transition-colors duration-300"
                            >
                                Instagram
                            </a>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
