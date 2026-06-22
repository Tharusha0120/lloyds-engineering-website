"use client";

import { motion } from "framer-motion";
import {
  ShieldCheck,
  Users2,
  Lightbulb,
  Globe,
  type LucideIcon,
} from "lucide-react";

type Reason = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const REASONS: Reason[] = [
  {
    icon: ShieldCheck,
    title: "Quality Focused",
    description:
      "We follow international standards to ensure the highest quality.",
  },
  {
    icon: Users2,
    title: "Experienced Team",
    description:
      "A team of passionate engineers with diverse industry experience.",
  },
  {
    icon: Lightbulb,
    title: "Innovative Solutions",
    description:
      "We use modern technologies to build future-ready solutions.",
  },
  {
    icon: Globe,
    title: "Global Standards",
    description:
      "Aligned with international practices for global competitiveness.",
  },
];

export default function WhyChooseUs() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl bg-slate-50/80 border border-slate-100 px-6 sm:px-8 lg:px-10 py-10 lg:py-12"
        >
          {/* 2 columns — title left, features right */}
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-12 items-center">
            {/* LEFT — Heading */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                  WHY CHOOSE US
                </span>
                <span className="h-0.5 w-8 bg-blue-600" />
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[30px] font-bold tracking-tight text-slate-900 leading-tight">
                Engineering Excellence.
                <br />
                Innovation in Every Solution.
              </h2>
            </div>

            {/* RIGHT — 4 features in a row with vertical dividers */}
            <div className="grid grid-cols-2 lg:grid-cols-4 divide-y divide-slate-200 lg:divide-y-0 lg:divide-x lg:divide-slate-200">
              {REASONS.map((reason, index) => {
                const Icon = reason.icon;
                return (
                  <motion.div
                    key={reason.title}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{
                      duration: 0.5,
                      delay: 0.2 + index * 0.1,
                      ease: "easeOut",
                    }}
                    className="px-4 lg:px-5 py-4 lg:py-0 first:pl-0 last:pr-0 lg:first:pl-0 lg:last:pr-0"
                  >
                    <Icon
                      className="w-6 h-6 text-blue-600 mb-3"
                      strokeWidth={2}
                    />
                    <h3 className="text-sm font-bold text-slate-900 mb-2">
                      {reason.title}
                    </h3>
                    <p className="text-[12.5px] leading-relaxed text-slate-600">
                      {reason.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}