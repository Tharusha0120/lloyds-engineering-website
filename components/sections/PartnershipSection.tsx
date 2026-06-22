"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function PartnershipSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl bg-slate-50/80 border border-slate-100 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0 items-stretch">
            {/* LEFT — Text content */}
            <div className="px-6 sm:px-8 lg:px-10 py-10 lg:py-12 flex flex-col justify-center">
              {/* Eyebrow */}
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="flex items-center gap-3 mb-4"
              >
                <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                  STRONGER TOGETHER
                </span>
                <span className="h-0.5 w-8 bg-blue-600" />
              </motion.div>

              {/* Heading */}
              <motion.h2
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-slate-900 leading-tight mb-4"
              >
                In Collaboration with Ensolex – Germany
              </motion.h2>

              {/* Description */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-[15px] leading-relaxed text-slate-600 mb-7 max-w-md"
              >
                Our partnership with Ensolex brings German engineering
                excellence and global experience to every solution we create.
              </motion.p>

              {/* CTA */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                <Link
                  href="/about/ensolex"
                  className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white text-sm font-semibold px-5 py-3 rounded-lg shadow-sm hover:shadow-md transition-all duration-200 w-fit"
                >
                  <span>Learn More About Ensolex</span>
                  <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
                </Link>
              </motion.div>
            </div>

            {/* RIGHT — Brand visual + building image */}
            <div className="relative min-h-[280px] lg:min-h-[340px] flex items-center justify-center overflow-hidden">
              {/* Ensolex wordmark layer */}
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: 0.3 }}
                className="absolute inset-0 z-20 flex flex-col items-center justify-center px-6 text-center pointer-events-none"
              >
                <div className="flex items-baseline">
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900 lowercase tracking-tight">
                    ensole
                  </span>
                  <span className="text-5xl sm:text-6xl lg:text-7xl font-bold text-red-500 lowercase tracking-tight">
                    x
                  </span>
                </div>
                <p className="mt-2 text-xs sm:text-sm font-medium text-slate-600 tracking-wide">
                  Engineering Excellence. Worldwide.
                </p>
              </motion.div>

              {/* Building image — soft, faded behind the wordmark */}
              <div className="absolute inset-0 z-10">
                <Image
                  src="/images/ensolex-building.png"
                  alt="Ensolex headquarters building in Germany"
                  fill
                  className="object-cover object-right opacity-90"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                />
                {/* Left fade so the wordmark stays readable */}
                <div className="absolute inset-0 bg-gradient-to-r from-slate-50 via-slate-50/60 to-transparent" />
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}