"use client";

import { motion } from "framer-motion";
import { Users, ShieldCheck } from "lucide-react";

const MINI_FEATURES = [
  {
    icon: Users,
    title: "Quick Response",
    description: "We value your time and respond promptly.",
  },
  {
    icon: ShieldCheck,
    title: "Confidentiality",
    description: "Your information and projects are safe with us.",
  },
];

export default function ContactHero() {
  return (
    <section className="relative bg-white overflow-hidden">
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-12 lg:pt-16 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="max-w-2xl"
        >
          <div className="flex items-center gap-3 mb-5">
            <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
              CONTACT US
            </span>
            <span className="h-0.5 w-8 bg-blue-600" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-[52px] font-bold tracking-tight text-slate-900 leading-[1.1] mb-5">
            Let&apos;s Build the
            <br />
            Future <span className="text-blue-600">Together.</span>
          </h1>

          <p className="text-base leading-relaxed text-slate-600 max-w-xl mb-10">
            Have a project in mind or need more information about our engineering services? We are here to help you turn your ideas into innovative, reliable and efficient solutions.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 max-w-2xl">
            {MINI_FEATURES.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: 0.2 + index * 0.1,
                    ease: "easeOut",
                  }}
                  className="flex items-start gap-3"
                >
                  <div className="flex-shrink-0 w-11 h-11 rounded-full bg-blue-50 flex items-center justify-center">
                    <Icon className="w-5 h-5 text-blue-600" strokeWidth={2} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-slate-900 mb-1">
                      {feature.title}
                    </h3>
                    <p className="text-[12.5px] leading-relaxed text-slate-600">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}