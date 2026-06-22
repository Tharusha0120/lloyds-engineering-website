"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

type Service = {
  title: string;
  description: string;
  features: string[];
  image: string;
  href: string;
};

const SERVICES: Service[] = [
  {
    title: "Electrical Engineering",
    description:
      "Designing and implementing reliable electrical systems for industrial, commercial and specialized applications.",
    features: [
      "Power Distribution Systems",
      "Control Panel Design",
      "Load Flow & Short Circuit Analysis",
      "Electrical Drawings & Documentation",
    ],
    image: "/images/svc-electrical.png",
    href: "/services/electrical",
  },
  {
    title: "Electronic Engineering",
    description:
      "End-to-end electronic product development from concept, circuit design to production.",
    features: [
      "Schematic Design",
      "PCB Layout Design",
      "Prototype Development",
      "Testing & Validation",
    ],
    image: "/images/svc-electronic.png",
    href: "/services/electronic",
  },
  {
    title: "Automation & Control",
    description:
      "Smart automation solutions to enhance efficiency, safety and productivity.",
    features: [
      "PLC Programming",
      "SCADA & HMI Solutions",
      "Industrial Automation",
      "Process Control Systems",
    ],
    image: "/images/svc-automation.png",
    href: "/services/automation",
  },
  {
    title: "Embedded Systems",
    description:
      "Custom embedded solutions designed for performance, reliability and real-world impact.",
    features: [
      "Firmware Development",
      "Microcontroller Applications",
      "IoT Solutions",
      "Device Integration",
    ],
    image: "/images/svc-embedded.png",
    href: "/services/embedded",
  },
  {
    title: "IoT & Smart Systems",
    description:
      "Connecting devices and systems to deliver intelligent, data-driven solutions.",
    features: [
      "IoT Device Development",
      "Wireless Communication",
      "Cloud Integration",
      "Remote Monitoring Solutions",
    ],
    image: "/images/svc-iot.png",
    href: "/services/iot",
  },
  {
    title: "Design & Prototyping",
    description:
      "Turning ideas into functional prototypes with fast, accurate and reliable development.",
    features: [
      "Concept Development",
      "3D Design & PCB Prototyping",
      "Rapid Prototyping",
      "Testing & Optimization",
    ],
    image: "/images/svc-design.png",
    href: "/services/design",
  },
];

export default function ServicesGrid() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
        {/* Section heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="text-center max-w-2xl mx-auto mb-12 lg:mb-14"
        >
          <p className="text-xs font-semibold tracking-[0.15em] text-blue-600 mb-3">
            WHAT WE DO
          </p>
          <h2 className="text-3xl sm:text-4xl lg:text-[40px] font-bold tracking-tight text-slate-900 leading-tight mb-3">
            Our Engineering Services
          </h2>
          <div className="h-1 w-16 bg-blue-600 rounded-full mx-auto" />
        </motion.div>

        {/* Cards grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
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
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: index * 0.08, ease: "easeOut" }}
    >
      <Link
        href={service.href}
        className="group flex flex-col bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm hover:shadow-2xl hover:border-blue-400 transition-all duration-300 h-full"
      >
        {/* Image */}
        <div
          className="relative w-full overflow-hidden bg-slate-100"
          style={{ height: "208px" }}
        >
          <Image
            src={service.image}
            alt={service.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 50vw, 33vw"
          />
        </div>

        {/* Content */}
        <div className="flex flex-col flex-1 p-6">
          {/* Centered title with accent line */}
          <div className="text-center mb-4">
            <h3 className="text-lg font-bold text-slate-900 mb-2 leading-tight group-hover:text-blue-600 transition-colors duration-200">
              {service.title}
            </h3>
            <div className="h-0.5 w-10 bg-blue-600 rounded-full mx-auto" />
          </div>

          {/* Description */}
          <p className="text-[13px] leading-relaxed text-slate-600 mb-5 text-center">
            {service.description}
          </p>

        {/* Features list with bullet points — centered inline-block for clean alignment */}
<div className="mt-auto pt-4 border-t border-slate-100 flex justify-center">
  <ul className="space-y-2 inline-block text-left">
    {service.features.map((feature) => (
      <li
        key={feature}
        className="flex items-center gap-2.5 text-[13px] text-slate-700 leading-relaxed"
      >
        <span
          className="block flex-shrink-0 rounded-full bg-blue-600"
          style={{ width: "6px", height: "6px" }}
        />
        <span>{feature}</span>
      </li>
    ))}
  </ul>
</div>
        </div>
      </Link>
    </motion.div>
  );
}