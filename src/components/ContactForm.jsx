"use client";

import { useState, useRef } from "react";
import { motion, useInView } from "framer-motion";

export default function ContactForm() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        message: "",
    });
    const [submitted, setSubmitted] = useState(false);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setSubmitted(true);
        setTimeout(() => setSubmitted(false), 4000);
        setFormData({ name: "", email: "", message: "" });
    };

    return (
        <motion.form
            ref={ref}
            initial={{ opacity: 0, y: 40 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
            onSubmit={handleSubmit}
            className="flex flex-col gap-8"
        >
            {/* Name */}
            <div className="group">
                <label
                    htmlFor="contact-name"
                    className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-3 block"
                >
                    Name
                </label>
                <input
                    id="contact-name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-warm-beige/50 py-3 font-body text-sm text-dark-charcoal placeholder:text-warm-gray/40 focus:outline-none focus:border-dark-charcoal transition-colors duration-500"
                    placeholder="Your name"
                />
            </div>

            {/* Email */}
            <div className="group">
                <label
                    htmlFor="contact-email"
                    className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-3 block"
                >
                    Email
                </label>
                <input
                    id="contact-email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-transparent border-b border-warm-beige/50 py-3 font-body text-sm text-dark-charcoal placeholder:text-warm-gray/40 focus:outline-none focus:border-dark-charcoal transition-colors duration-500"
                    placeholder="your@email.com"
                />
            </div>

            {/* Message */}
            <div className="group">
                <label
                    htmlFor="contact-message"
                    className="font-body text-[10px] tracking-ultra-wide uppercase text-warm-gray mb-3 block"
                >
                    Message
                </label>
                <textarea
                    id="contact-message"
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    className="w-full bg-transparent border-b border-warm-beige/50 py-3 font-body text-sm text-dark-charcoal placeholder:text-warm-gray/40 focus:outline-none focus:border-dark-charcoal transition-colors duration-500 resize-none"
                    placeholder="Tell us about your project..."
                />
            </div>

            {/* Submit Button */}
            <motion.button
                type="submit"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="mt-4 self-start font-body text-[11px] tracking-ultra-wide uppercase py-4 px-12 border border-dark-charcoal text-dark-charcoal hover:bg-dark-charcoal hover:text-white transition-all duration-500"
            >
                {submitted ? "Message Sent ✓" : "Send Message"}
            </motion.button>
        </motion.form>
    );
}
