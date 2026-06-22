"use client";

import { motion } from "framer-motion";
import { MapPin } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactMap() {
  const mapEmbedUrl =
    "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d31686.41789!2d79.85515!3d6.9101!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ae2596f1e1c4d4b%3A0xabcdef!2sColombo%2007!5e0!3m2!1sen!2slk!4v1700000000000";

  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative rounded-2xl overflow-hidden border border-slate-100 shadow-sm"
          style={{ height: "400px" }}
        >
          <iframe
            src={mapEmbedUrl}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Lloyds Engineering and Innovations location"
          />

          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none flex flex-col items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center shadow-lg ring-4 ring-white/40">
              <MapPin className="w-5 h-5 text-white" strokeWidth={2.5} />
            </div>

            <div className="bg-white rounded-lg shadow-lg border border-slate-100 px-4 py-3 max-w-[220px]">
              <p className="text-sm font-bold text-slate-900 mb-0.5">
                Lloyds Engineering and Innovations
              </p>
              <p className="text-xs text-slate-600 leading-relaxed">
                {SITE_CONFIG.address}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}