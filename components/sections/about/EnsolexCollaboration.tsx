"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function EnsolexCollaboration() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl bg-slate-50/80 border border-slate-100 overflow-hidden"
        >
          <div className="grid lg:grid-cols-2 gap-0 items-center">
            {/* LEFT — Text */}
            <div className="px-6 sm:px-8 lg:px-12 py-10 lg:py-14">
              <div className="flex items-center gap-3 mb-5">
                <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                  STRONGER TOGETHER
                </span>
                <span className="h-0.5 w-8 bg-blue-600" />
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-slate-900 leading-tight mb-5">
                In Collaboration with Ensolex – Germany
              </h2>

              <p className="text-[15px] leading-relaxed text-slate-600 mb-7 max-w-lg">
                We are proud to be backed by Ensolex, a German engineering
                company with a strong track record of delivering high
                performance solutions across global markets. This
                collaboration strengthens our capabilities and brings
                international standards and expertise to everything we do.
              </p>

              <Link
                href="/about/ensolex"
                className="group inline-flex items-center gap-2 bg-white border border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 text-sm font-semibold px-5 py-3 rounded-lg transition-all duration-200 w-fit"
              >
                <span>Learn More About Ensolex</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* RIGHT — World map with connection */}
            <div className="relative min-h-[300px] lg:min-h-[400px] flex items-center justify-center px-6 py-8 lg:py-0">
              <WorldMapVisual />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function WorldMapVisual() {
  return (
    <div className="relative w-full max-w-md lg:max-w-lg aspect-[5/3]">
      {/* World map background image */}
      <div
        className="absolute inset-0 bg-no-repeat bg-center bg-contain opacity-40"
        style={{ backgroundImage: "url('/images/world-map.png')" }}
      />

      <svg
        viewBox="0 0 1000 500"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="relative w-full h-full"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.9" />
            <stop offset="50%" stopColor="#2563eb" stopOpacity="1" />
            <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.9" />
          </linearGradient>

          <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="4" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Connection line */}
        <motion.path
          d="M 510,150 Q 620,220 715,300"
          stroke="url(#lineGradient)"
          strokeWidth="4"
          strokeLinecap="round"
          fill="none"
          filter="url(#glow)"
          initial={{ pathLength: 0, opacity: 0 }}
          whileInView={{ pathLength: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.5, delay: 0.3, ease: "easeInOut" }}
        />

        {/* Traveling dot */}
        <motion.circle
          r="6"
          fill="#2563eb"
          filter="url(#glow)"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 1.8, duration: 0.3 }}
        >
          <animateMotion
            dur="3s"
            repeatCount="indefinite"
            path="M 510,150 Q 620,220 715,300"
            begin="1.8s"
          />
        </motion.circle>

        {/* Germany marker */}
        <motion.circle
          cx="510"
          cy="150"
          r="28"
          fill="#2563eb"
          opacity="0.15"
          initial={{ scale: 0 }}
          whileInView={{ scale: [1, 1.4, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 0.5, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "510px 150px" }}
        />
        <motion.circle cx="510" cy="150" r="18" fill="#2563eb" opacity="0.3" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.3 }} />
        <motion.circle cx="510" cy="150" r="9" fill="#2563eb" filter="url(#glow)" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 0.3 }} />

        {/* Sri Lanka marker */}
        <motion.circle
          cx="715"
          cy="300"
          r="28"
          fill="#2563eb"
          opacity="0.15"
          initial={{ scale: 0 }}
          whileInView={{ scale: [1, 1.4, 1] }}
          viewport={{ once: true }}
          transition={{ duration: 2, delay: 1.8, repeat: Infinity, ease: "easeInOut" }}
          style={{ transformOrigin: "715px 300px" }}
        />
        <motion.circle cx="715" cy="300" r="18" fill="#2563eb" opacity="0.3" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.5, delay: 1.6 }} />
        <motion.circle cx="715" cy="300" r="9" fill="#2563eb" filter="url(#glow)" initial={{ scale: 0 }} whileInView={{ scale: 1 }} viewport={{ once: true }} transition={{ duration: 0.4, delay: 1.6 }} />
      </svg>

      {/* Germany label */}
      <motion.div
        initial={{ opacity: 0, y: -10, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 0.7 }}
        className="absolute bg-white border border-blue-100 rounded-lg shadow-md px-3 py-2"
        style={{ left: "44%", top: "20%" }}
      >
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600" />
          <p className="text-[12px] font-bold text-slate-900 leading-tight">Ensolex</p>
        </div>
        <p className="text-[11px] text-slate-500 leading-tight">Germany</p>
      </motion.div>

      {/* Sri Lanka label */}
      <motion.div
        initial={{ opacity: 0, y: 10, scale: 0.9 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: 2 }}
        className="absolute bg-white border border-blue-100 rounded-lg shadow-md px-3 py-2"
        style={{ left: "62%", top: "66%" }}
      >
        <div className="flex items-center gap-1.5 mb-0.5">
          <span className="inline-block w-1.5 h-1.5 rounded-full bg-blue-600" />
          <p className="text-[12px] font-bold text-slate-900 leading-tight">
            Lloyds Engineering &amp; Innovations
          </p>
        </div>
        <p className="text-[11px] text-slate-500 leading-tight">Sri Lanka</p>
      </motion.div>
    </div>
  );
}