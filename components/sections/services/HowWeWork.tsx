"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Users,
  ClipboardEdit,
  Code2,
  Rocket,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

type Step = {
  number: string;
  icon: LucideIcon;
  title: string;
  description: string;
};

const STEPS: Step[] = [
  {
    number: "01",
    icon: Users,
    title: "Understand",
    description: "We listen, learn and analyze your requirements thoroughly.",
  },
  {
    number: "02",
    icon: ClipboardEdit,
    title: "Design",
    description: "We create smart, efficient and scalable engineering designs.",
  },
  {
    number: "03",
    icon: Code2,
    title: "Develop",
    description:
      "Our team builds, tests and integrates the solution with precision.",
  },
  {
    number: "04",
    icon: Rocket,
    title: "Deliver",
    description:
      "We deliver reliable solutions that drive results and long-term value.",
  },
];

export default function HowWeWork() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="rounded-2xl bg-slate-50/80 border border-slate-100 px-6 sm:px-8 lg:px-10 py-10 lg:py-12"
        >
          <div className="grid lg:grid-cols-[1fr_2fr] gap-10 lg:gap-12 items-start">
            {/* LEFT — title and CTA */}
            <div>
              <div className="flex items-center gap-3 mb-4">
                <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                  OUR PROCESS
                </span>
                <span className="h-0.5 w-8 bg-blue-600" />
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-[32px] font-bold tracking-tight text-slate-900 leading-tight mb-4">
                How We Work
              </h2>

              <p className="text-[14px] leading-relaxed text-slate-600 mb-6 max-w-md">
                A structured and transparent process that ensures quality,
                clarity and successful project delivery.
              </p>

              <Link
                href="/contact"
                className="group inline-flex items-center gap-2 bg-white border border-blue-200 hover:border-blue-300 hover:bg-blue-50 text-blue-600 text-sm font-semibold px-5 py-3 rounded-lg transition-all duration-200 w-fit"
              >
                <span>Get In Touch</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
            </div>

            {/* RIGHT — 4 connected steps */}
            <div className="relative">
              <div className="grid grid-cols-2 lg:grid-cols-4 gap-y-10 gap-x-2">
                {STEPS.map((step, index) => {
                  const Icon = step.icon;
                  const isLast = index === STEPS.length - 1;

                  return (
                    <motion.div
                      key={step.number}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, amount: 0.3 }}
                      transition={{
                        duration: 0.5,
                        delay: 0.2 + index * 0.12,
                        ease: "easeOut",
                      }}
                      className="relative flex flex-col items-start"
                    >
                      {/* Icon + dotted connector */}
                      <div className="relative w-full flex items-center mb-5">
                        {/* Large icon circle with soft blue bg */}
                        <div
                          className="relative z-10 rounded-full bg-blue-50 flex items-center justify-center flex-shrink-0"
                          style={{ width: "76px", height: "76px" }}
                        >
                          <Icon
                            className="w-8 h-8 text-blue-600"
                            strokeWidth={1.6}
                          />
                        </div>

                        {/* Dotted connector line — only between steps, only on lg+ */}
                        {!isLast && (
                          <div
                            className="hidden lg:block flex-1 ml-3"
                            style={{
                              borderTop: "2px dotted #93c5fd",
                            }}
                          />
                        )}
                      </div>

                      {/* Number */}
                      <div className="text-xl font-bold text-blue-600 mb-1">
                        {step.number}
                      </div>

                      {/* Title */}
                      <h3 className="text-base font-bold text-slate-900 mb-2 leading-tight">
                        {step.title}
                      </h3>

                      {/* Description */}
                      <p className="text-[12.5px] leading-relaxed text-slate-600">
                        {step.description}
                      </p>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}