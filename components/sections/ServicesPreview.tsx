"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

type Service = {
  title: string;
  description: string;
  image: string;
  href: string;
};

const SERVICES: Service[] = [
  {
    title: "Electrical Engineering",
    description:
      "Designing and implementing reliable electrical systems for industrial and commercial applications.",
    image: "/images/service-electrical.png",
    href: "/services/electrical",
  },
  {
    title: "Electronic Engineering",
    description:
      "From concept to production, we deliver innovative electronic solutions.",
    image: "/images/service-electronic.png",
    href: "/services/electronic",
  },
  {
    title: "Automation & Control",
    description:
      "Smart automation solutions to improve efficiency and productivity.",
    image: "/images/service-automation.png",
    href: "/services/automation",
  },
  {
    title: "Embedded Systems",
    description:
      "Custom embedded solutions designed for performance and reliability.",
    image: "/images/service-embedded.png",
    href: "/services/embedded",
  },
  {
    title: "Design & Prototyping",
    description:
      "Product design, simulation and prototyping to bring your ideas to life.",
    image: "/images/service-design.png",
    href: "/services/design",
  },
];

export default function ServicesPreview() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-10 lg:mb-12"
        >
          <div>
            {/* Eyebrow */}
            <div className="flex items-center gap-3 mb-4">
              <span className="h-0.5 w-8 bg-blue-600" />
              <span className="text-xs font-semibold tracking-[0.15em] text-blue-600">
                WHAT WE DO
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-slate-900 leading-tight">
              Our Engineering Services
            </h2>
          </div>

          {/* View All link */}
          <Link
            href="/services"
            className="group inline-flex items-center gap-2 text-sm font-semibold text-blue-600 hover:text-blue-700 transition-colors"
          >
            <span>View All Services</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </motion.div>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5 lg:gap-4">
          {SERVICES.map((service, index) => (
            <ServiceCard key={service.title} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}

function ServiceCard({
  service,
  index,
}: {
  service: Service;
  index: number;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <Link
        href={service.href}
        className="group block bg-white rounded-xl overflow-hidden border border-slate-100 hover:border-slate-200 hover:shadow-lg transition-all duration-300 h-full"
      >
        {/* Image */}
        <div className="relative w-full aspect-[4/3] overflow-hidden bg-slate-100">
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 20vw"
          />
        </div>

        {/* Content */}
        <div className="p-5 lg:p-5">
          <h3 className="text-base font-bold text-slate-900 mb-2 leading-tight">
            {service.title}
          </h3>
          <p className="text-[13px] leading-relaxed text-slate-600 mb-5 min-h-[60px]">
            {service.description}
          </p>

          {/* Arrow indicator */}
          <div className="flex items-center">
            <span className="inline-flex items-center justify-center w-8 h-8 rounded-full text-blue-600 transition-all duration-300 group-hover:bg-blue-50 group-hover:translate-x-1">
              <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}