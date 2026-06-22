"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-16 lg:pb-24">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          {/* LEFT COLUMN — Text content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="relative z-10"
          >
            {/* Eyebrow tag */}
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="flex items-center gap-3 mb-6"
            >
              <span className="h-0.5 w-8 bg-blue-600" />
              <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                ENGINEERING EXCELLENCE. INNOVATING TOMORROW.
              </span>
            </motion.div>

            {/* Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] tracking-tight text-slate-900"
            >
              Lloyds Engineering
              <br />
              <span className="text-blue-600">& Innovations</span>
            </motion.h1>

            {/* Description */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-6 text-base lg:text-[17px] leading-relaxed text-slate-600 max-w-xl"
            >
              We are a forward-thinking engineering company providing
              innovative solutions in Electrical and Electronic Engineering.
              Driven by quality, precision and a passion for innovation.
            </motion.p>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="mt-8 flex flex-wrap gap-3"
            >
              <Link
                href="/services"
                className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
              >
                <span>Our Services</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

              <Link
                href="/about"
                className="inline-flex items-center justify-center bg-white border border-slate-200 hover:border-slate-300 text-slate-900 text-sm font-semibold px-6 py-3.5 rounded-lg hover:bg-slate-50 transition-all duration-200"
              >
                About Us
              </Link>
            </motion.div>

            {/* Collaboration tag */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="mt-12"
            >
              <p className="text-xs font-semibold tracking-[0.15em] text-slate-500 mb-3">
                IN COLLABORATION WITH
              </p>
              <div className="flex items-center gap-5">
                {/* Ensolex wordmark */}
                <div className="flex items-baseline">
                  <span className="text-2xl font-bold text-slate-900 lowercase tracking-tight">
                    ensole
                  </span>
                  <span className="text-2xl font-bold text-red-500 lowercase tracking-tight">
                    x
                  </span>
                </div>

                {/* Divider */}
                <div className="h-8 w-px bg-slate-300" />

                {/* Germany flag + label */}
                <div className="flex items-center gap-2">
                  <div
                    className="w-7 h-5 rounded-sm overflow-hidden flex flex-col shadow-sm"
                    aria-label="German flag"
                  >
                    <div className="flex-1 bg-black" />
                    <div className="flex-1 bg-red-600" />
                    <div className="flex-1 bg-yellow-400" />
                  </div>
                  <span className="text-sm font-semibold text-slate-900 tracking-wide">
                    GERMANY
                  </span>
                </div>
              </div>
            </motion.div>
          </motion.div>

          {/* RIGHT COLUMN — Hero image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative h-[400px] sm:h-[500px] lg:h-[580px] w-full"
          >
            {/* Soft gradient fade on the left edge for that blended look */}
            <div className="absolute inset-0 z-10 bg-gradient-to-r from-white via-white/40 to-transparent w-1/3 pointer-events-none" />

            <div className="relative h-full w-full rounded-2xl overflow-hidden">
              <Image
                src="/images/hero-electrical.png"
                alt="Industrial electrical control panel with circuit breakers and wiring"
                fill
                priority
                className="object-cover"
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}