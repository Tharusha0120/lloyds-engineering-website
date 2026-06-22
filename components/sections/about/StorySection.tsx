"use client";

import Image from "next/image";
import { motion } from "framer-motion";

export default function StorySection() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        <div className="grid lg:grid-cols-2 gap-10 lg:gap-14 items-center">
          {/* LEFT — Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <div className="flex items-center gap-3 mb-5">
              <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                OUR STORY
              </span>
              <span className="h-0.5 w-8 bg-blue-600" />
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-slate-900 leading-[1.15] mb-6">
              Built on Expertise.
              <br />
              Driven by <span className="text-blue-600">Passion.</span>
            </h2>

            <div className="space-y-4 text-[15px] leading-relaxed text-slate-600">
              <p>
                Lloyds Engineering &amp; Innovations was founded with a vision
                to deliver high-quality engineering solutions that make a
                difference. We bring together deep technical knowledge and a
                passion for innovation to help industries and businesses
                achieve more through reliable and intelligent engineering.
              </p>
              <p>
                Although we are a new company, our team brings years of
                experience in the electrical and electronic engineering
                domain, with a strong foundation in design, development and
                problem solving.
              </p>
            </div>
          </motion.div>

          {/* RIGHT — Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
            className="relative w-full h-[340px] sm:h-[400px] lg:h-[460px] rounded-2xl overflow-hidden bg-blue-50"
          >
            <Image
              src="/images/about-story.jpg"
              alt="Electronic engineering and PCB precision work"
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 100vw, 50vw"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}