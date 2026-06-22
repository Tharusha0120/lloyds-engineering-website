"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import {
  Phone,
  Mail,
  MapPin,
  Link2,
  Share2,
  Camera,
  MessageCircle,
} from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

const QUICK_LINKS = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Services", href: "/services" },
  { label: "Contact", href: "/contact" },
];

const FOOTER_SERVICES = [
  { label: "Electrical Engineering", href: "/services/electrical" },
  { label: "Electronic Engineering", href: "/services/electronic" },
  { label: "Automation & Control", href: "/services/automation" },
  { label: "Embedded Systems", href: "/services/embedded" },
  { label: "Design & Prototyping", href: "/services/design" },
];

const SOCIAL_LINKS = [
  { icon: Link2, href: "https://linkedin.com", label: "LinkedIn" },
  { icon: Share2, href: "https://facebook.com", label: "Facebook" },
  { icon: Camera, href: "https://instagram.com", label: "Instagram" },
  { icon: MessageCircle, href: "https://wa.me/94701234567", label: "WhatsApp" },
];

export default function Footer() {
  return (
    <footer className="bg-white border-t border-slate-100">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12"
        >
          <div className="lg:col-span-1">
            <Link href="/" className="flex items-center gap-2 group mb-5">
              <LogoMark />
              <div className="flex flex-col leading-none">
                <span className="text-xl font-bold tracking-wide text-slate-900">
                  {SITE_CONFIG.name}
                </span>
                <span className="text-[8px] font-semibold tracking-[0.18em] text-slate-500 mt-0.5">
                  {SITE_CONFIG.tagline}
                </span>
              </div>
            </Link>

            <p className="text-sm leading-relaxed text-slate-600 mb-6 max-w-xs">
              We are committed to delivering innovative, reliable and efficient engineering solutions.
            </p>

            <div className="flex items-center gap-2">
              {SOCIAL_LINKS.map((social) => {
                const Icon = social.icon;
                return (
                  <Link
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="w-9 h-9 rounded-full bg-slate-100 hover:bg-blue-600 text-slate-700 hover:text-white flex items-center justify-center transition-all duration-200 hover:scale-105"
                  >
                    <Icon className="w-4 h-4" />
                  </Link>
                );
              })}
            </div>
          </div>

          <div>
            <h4 className="text-base font-bold text-slate-900 mb-5">Quick Links</h4>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-slate-900 mb-5">Our Services</h4>
            <ul className="space-y-3">
              {FOOTER_SERVICES.map((service) => (
                <li key={service.label}>
                  <Link
                    href={service.href}
                    className="group flex items-center gap-2 text-sm text-slate-600 hover:text-blue-600 transition-colors duration-200"
                  >
                    <span className="text-blue-600">{">"}</span>
                    <span>{service.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-base font-bold text-slate-900 mb-5">Get In Touch</h4>
            <ul className="space-y-4">
              <li>
                <Link
                  href={`tel:${SITE_CONFIG.phone.replace(/\s/g, "")}`}
                  className="group flex items-start gap-3 text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                    <Phone className="w-3.5 h-3.5 text-blue-600" />
                  </span>
                  <span className="pt-1.5">{SITE_CONFIG.phone}</span>
                </Link>
              </li>

              <li>
                <Link
                  href={`mailto:${SITE_CONFIG.email}`}
                  className="group flex items-start gap-3 text-sm text-slate-600 hover:text-blue-600 transition-colors"
                >
                  <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 group-hover:bg-blue-100 flex items-center justify-center transition-colors">
                    <Mail className="w-3.5 h-3.5 text-blue-600" />
                  </span>
                  <span className="pt-1.5">{SITE_CONFIG.email}</span>
                </Link>
              </li>

              <li className="flex items-start gap-3 text-sm text-slate-600">
                <span className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-50 flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-blue-600" />
                </span>
                <span className="pt-1.5 leading-relaxed">{SITE_CONFIG.address}</span>
              </li>
            </ul>
          </div>
        </motion.div>
      </div>

      <div className="border-t border-slate-100">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-5">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <p className="text-xs text-slate-500">
              © {new Date().getFullYear()} Lloyds Engineering & Innovations. All Rights Reserved.
            </p>
            <div className="flex items-center gap-6">
              <Link
                href="/privacy"
                className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
              >
                Privacy Policy
              </Link>
              <span className="text-slate-300">|</span>
              <Link
                href="/terms"
                className="text-xs text-slate-500 hover:text-blue-600 transition-colors"
              >
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

function LogoMark() {
  return (
    <div className="flex items-center" aria-hidden="true">
      <Image
        src="/images/logo.png"
        alt="Lloyds Engineering & Innovations"
        width={44}
        height={44}
        className="w-11 h-11 object-contain"
        priority
      />
    </div>
  );
}