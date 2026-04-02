"use client";

import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function SectionReveal({
    children,
    className = "",
    direction = "up",
    delay = 0,
    once = true,
}) {
    const ref = useRef(null);
    const isInView = useInView(ref, { once, margin: "-10%" });

    const variants = {
        hidden: {
            opacity: 0,
            y: direction === "up" ? 60 : direction === "down" ? -60 : 0,
            x: direction === "left" ? 60 : direction === "right" ? -60 : 0,
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
            transition: {
                duration: 1.5,
                delay: delay,
                ease: [0.22, 1, 0.36, 1], // Cinematic ease-out
            },
        },
    };

    return (
        <motion.div
            ref={ref}
            initial="hidden"
            animate={isInView ? "visible" : "hidden"}
            variants={variants}
            className={className}
        >
            {children}
        </motion.div>
    );
}
