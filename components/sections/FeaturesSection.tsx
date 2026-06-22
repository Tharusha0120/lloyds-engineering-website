"use client";

import { motion } from "framer-motion";
import { Zap, Cpu, Settings, Globe, type LucideIcon } from "lucide-react";

type Feature = {
  icon: LucideIcon;
  title: string;
  description: string;
};

const FEATURES: Feature[] = [
  {
    icon: Zap,
    title: "Electrical Engineering",
    description:
      "Power systems, control systems, and reliable electrical solutions.",
  },
  {
    icon: Cpu,
    title: "Electronic Engineering",
    description:
      "PCB design, embedded systems, and electronic product development.",
  },
  {
    icon: Settings,
    title: "Innovation Driven",
    description:
      "We leverage modern technologies to deliver smart and efficient solutions.",
  },
  {
    icon: Globe,
    title: "Global Collaboration",
    description:
      "Backed by German engineering expertise and international standards.",
  },
];

export default function FeaturesSection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="rounded-2xl bg-slate-50/80 border border-slate-100 px-6 sm:px-8 lg:px-10 py-8 lg:py-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-4">
            {FEATURES.map((feature, index) => (
              <FeatureCard key={feature.title} feature={feature} index={index} />
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function FeatureCard({
  feature,
  index,
}: {
  feature: Feature;
  index: number;
}) {
  const Icon = feature.icon;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: "easeOut" }}
      className="flex items-start gap-4 group"
    >
      {/* Icon container */}
      <div className="flex-shrink-0 w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center transition-all duration-300 group-hover:bg-blue-100 group-hover:scale-105">
        <Icon className="w-5 h-5 text-blue-600" strokeWidth={2} />
      </div>

      {/* Text content */}
      <div className="flex-1 min-w-0">
        <h3 className="text-[15px] font-semibold text-slate-900 mb-1.5 leading-tight">
          {feature.title}
        </h3>
        <p className="text-[13px] leading-relaxed text-slate-600">
          {feature.description}
        </p>
      </div>
    </motion.div>
  );
}