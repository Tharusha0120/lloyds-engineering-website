"use client";

import { motion } from "framer-motion";
import { Mountain, Eye, Diamond, Check } from "lucide-react";

const VALUES_LIST = [
  "Integrity in everything we do",
  "Excellence in execution",
  "Innovation in our thinking",
  "Respect and teamwork",
];

export default function MissionVisionValues() {
  return (
    <section className="bg-slate-50/80 border-y border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <div className="flex items-center justify-center gap-3 mb-4">
            <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
              OUR FOUNDATION
            </span>
            <span className="h-0.5 w-8 bg-blue-600" />
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-slate-900 leading-tight">
            Mission, Vision &amp; Values
          </h2>
        </motion.div>

        {/* 3 columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {/* Mission */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0, ease: "easeOut" }}
            className="flex items-start gap-5"
          >
            <div className="flex-shrink-0 w-[72px] h-[72px] rounded-full bg-blue-100/60 flex items-center justify-center">
              <Mountain
                className="w-8 h-8 text-blue-600"
                strokeWidth={1.6}
              />
            </div>
            <div className="flex-1 min-w-0 pt-1.5">
              <h3 className="text-[22px] font-bold text-slate-900 mb-3 leading-tight">
                Our Mission
              </h3>
              <p className="text-[14px] leading-[1.7] text-slate-600">
                To deliver innovative, reliable and efficient engineering
                solutions that empower our clients to succeed and build a
                smarter, sustainable future.
              </p>
            </div>
          </motion.div>

          {/* Vision */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.1, ease: "easeOut" }}
            className="flex items-start gap-5"
          >
            <div className="flex-shrink-0 w-[72px] h-[72px] rounded-full bg-blue-100/60 flex items-center justify-center">
              <Eye className="w-8 h-8 text-blue-600" strokeWidth={1.6} />
            </div>
            <div className="flex-1 min-w-0 pt-1.5">
              <h3 className="text-[22px] font-bold text-slate-900 mb-3 leading-tight">
                Our Vision
              </h3>
              <p className="text-[14px] leading-[1.7] text-slate-600">
                To be a globally recognized engineering company known for
                excellence, innovation and creating lasting value through
                technology.
              </p>
            </div>
          </motion.div>

          {/* Values */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
            className="flex items-start gap-5"
          >
            <div className="flex-shrink-0 w-[72px] h-[72px] rounded-full bg-blue-100/60 flex items-center justify-center">
              <Diamond
                className="w-8 h-8 text-blue-600"
                strokeWidth={1.6}
              />
            </div>
            <div className="flex-1 min-w-0 pt-1.5">
              <h3 className="text-[22px] font-bold text-slate-900 mb-3 leading-tight">
                Our Values
              </h3>
              <ul className="space-y-2.5">
                {VALUES_LIST.map((value) => (
                  <li
                    key={value}
                    className="flex items-center gap-2.5 text-[14px] text-slate-600"
                  >
                    <span className="flex-shrink-0 w-[18px] h-[18px] rounded-full bg-blue-600 flex items-center justify-center">
                      <Check
                        className="w-3 h-3 text-white"
                        strokeWidth={3}
                      />
                    </span>
                    <span>{value}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}