"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Target, ShieldCheck, Lightbulb, Users } from "lucide-react";

const MINI_FEATURES = [
  {
    icon: Target,
    title: "Purpose Driven",
    description: "Solutions that create real impact.",
  },
  {
    icon: ShieldCheck,
    title: "Quality First",
    description: "We follow global standards and best practices.",
  },
  {
    icon: Lightbulb,
    title: "Innovation Focused",
    description: "We embrace new technologies to solve tomorrow's challenges.",
  },
  {
    icon: Users,
    title: "Customer Centric",
    description: "We build long term partnerships based on trust.",
  },
];

export default function AboutHero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-16 lg:pb-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-12 items-start">
          {/* LEFT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                ABOUT US
              </span>
              <span className="h-0.5 w-8 bg-blue-600" />
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-slate-900 leading-[1.1] mb-6">
              Engineering Excellence.
              <br />
              Innovating the <span className="text-blue-600">Future.</span>
            </h1>

            <p className="text-base leading-relaxed text-slate-600 max-w-xl mb-10">
              Lloyds Engineering &amp; Innovations is a forward-thinking
              engineering company specializing in Electrical and Electronic
              Engineering. We combine technical expertise, innovative thinking
              and a commitment to quality to deliver future-ready solutions.
            </p>

            {/* Mini features — 2 cols on mobile, 4 cols on desktop */}
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-4">
              {MINI_FEATURES.map((feature, index) => {
                const Icon = feature.icon;
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + index * 0.08,
                      ease: "easeOut",
                    }}
                  >
                    <div className="w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center mb-3">
                      <Icon className="w-5 h-5 text-blue-600" strokeWidth={2} />
                    </div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-[12px] leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>

          {/* RIGHT — Angled image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
            className="relative w-full h-[400px] sm:h-[500px] lg:h-[600px]"
          >
            <div
              className="relative h-full w-full overflow-hidden bg-slate-100"
              style={{
                clipPath: "polygon(8% 0, 100% 0, 100% 100%, 0 100%)",
              }}
            >
              <Image
                src="/images/about-hero.jpg"
                alt="Engineer working with control systems and monitors"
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