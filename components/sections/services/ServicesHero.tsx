"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function ServicesHero() {
  return (
    <section className="relative bg-slate-50/60 overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-10 lg:pt-14 pb-12 lg:pb-16">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                OUR SERVICES
              </span>
              <span className="h-0.5 w-8 bg-blue-600" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-slate-900 leading-[1.1] mb-3">
              Engineering Solutions
              <br />
              Built for the <span className="text-blue-600">Future</span>
            </h1>

            <div className="h-1 w-16 bg-blue-600 rounded-full mb-6" />

            <p className="text-base leading-relaxed text-slate-600 max-w-xl">
              We provide innovative and reliable engineering solutions in
              Electrical and Electronic Engineering. From concept to
              implementation, we deliver quality, efficiency and value in
              every solution we create.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative h-[320px] sm:h-[400px] lg:h-[460px] w-full rounded-2xl overflow-hidden bg-slate-100"
          >
            <Image
              src="/images/services-hero.png"
              alt="Precision PCB engineering and circuit fabrication"
              fill
              priority
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}