"use client";

import { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, MessageCircle, Send } from "lucide-react";
import { SITE_CONFIG } from "@/lib/constants";

export default function ContactInfoForm() {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pb-16 lg:pb-20">
        <div
          className="grid gap-6 lg:gap-8"
          style={{ gridTemplateColumns: "minmax(0, 1fr) minmax(0, 2fr)" }}
        >
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
            className="rounded-2xl bg-slate-50/80 border border-slate-100 p-8 lg:p-10"
          >
            <h2 className="textlul-2xl font-bold text-slate-900 mb-2">
              Get In Touch
            </h2>
            <div className="h-1 w-10 bg-blue-600 rounded-full mb-10" />

            <ul className="space-y-6">
              <ContactItem
                icon={Phone}
                label="Phone"
                values={[SITE_CONFIG.phone, SITE_CONFIG.phoneSecondary]}
              />
              <ContactItem
                icon={Mail}
                label="Email"
                values={[SITE_CONFIG.email, SITE_CONFIG.emailSecondary]}
                breakAll
              />
              <ContactItem
                icon={MapPin}
                label="Address"
                values={[SITE_CONFIG.address]}
              />
              <ContactItem
                icon={Clock}
                label="Working Hours"
                values={["Monday \u2013 Friday\n8:30 AM \u2013 5:30 PM"]}
              />
              <ContactItem
                icon={MessageCircle}
                label="WhatsApp"
                values={[SITE_CONFIG.whatsapp]}
              />
            </ul>
          </motion.div>

          <ContactForm />
        </div>
      </div>
    </section>
  );
}

function ContactItem({
  icon: Icon,
  label,
  values,
  breakAll = false,
}: {
  icon: React.ComponentType<{ className?: string; strokeWidth?: number }>;
  label: string;
  values: string[];
  breakAll?: boolean;
}) {
  return (
    <li className="flex items-start gap-5">
      <div className="flex-shrink-0 w-14 h-14 rounded-xl bg-blue-50 flex items-center justify-center">
        <Icon className="w-6 h-6 text-blue-600" strokeWidth={1.8} />
      </div>
      <div className="min-w-0 flex-1 pt-1">
        <p className="text-[15px] font-bold text-slate-900 mb-2 leading-tight">
          {label}
        </p>
        <div className="space-y-1">
          {values.map((value, i) => (
            <p
              key={i}
              className={`text-[14px] text-slate-600 leading-[1.6] whitespace-pre-line ${
                breakAll ? "break-all" : ""
              }`}
            >
              {value}
            </p>
          ))}
        </div>
      </div>
    </li>
  );
}

function ContactForm() {
  const [formData, setFormData] = useState({
    name: "",
    company: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [agreed, setAgreed] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!agreed) return;
    setSubmitting(true);

    await new Promise((resolve) => setTimeout(resolve, 1000));

    setSubmitted(true);
    setSubmitting(false);

    setTimeout(() => {
      setSubmitted(false);
      setFormData({
        name: "",
        company: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
      });
      setAgreed(false);
    }, 3000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="rounded-2xl bg-slate-50/80 border border-slate-100 p-8 lg:p-10"
    >
      <h2 className="text-2xl font-bold text-slate-900 mb-2">
        Send Us a Message
      </h2>
      <div className="h-1 w-10 bg-blue-600 rounded-full mb-10" />

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-5">
          <FormField
            label="Your Name"
            name="name"
            type="text"
            placeholder="Enter your name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <FormField
            label="Company / Organization"
            name="company"
            type="text"
            placeholder="Enter company name"
            value={formData.company}
            onChange={handleChange}
          />
        </div>

        <div className="grid sm:grid-cols-2 gap-5">
          <FormField
            label="Email Address"
            name="email"
            type="email"
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
            required
          />
          <FormField
            label="Phone Number"
            name="phone"
            type="tel"
            placeholder="Enter your phone number"
            value={formData.phone}
            onChange={handleChange}
          />
        </div>

        <FormField
          label="Subject"
          name="subject"
          type="text"
          placeholder="Enter subject"
          value={formData.subject}
          onChange={handleChange}
          required
        />

        <div>
          <label
            htmlFor="message"
            className="block text-sm font-semibold text-slate-900 mb-2"
          >
            Your Message <span className="text-blue-600">*</span>
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            placeholder="Write your message here..."
            value={formData.message}
            onChange={handleChange}
            required
            className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200 resize-none"
          />
        </div>

        <label className="flex items-start gap-3 cursor-pointer pt-2">
          <input
            type="checkbox"
            checked={agreed}
            onChange={(e) => setAgreed(e.target.checked)}
            className="mt-1 w-4 h-4 text-blue-600 border-slate-300 rounded focus:ring-2 focus:ring-blue-100 accent-blue-600"
          />
          <span className="text-[13px] text-slate-600">
            I agree to the{" "}
            <Link
              href="/privacy"
              className="text-blue-600 hover:text-blue-700 font-medium"
            >
              Privacy Policy
            </Link>
            .
          </span>
        </label>

        <button
          type="submit"
          disabled={!agreed || submitting || submitted}
          className="group inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-sm font-semibold px-6 py-3.5 rounded-lg shadow-sm hover:shadow-md transition-all duration-200"
        >
          <span>
            {submitted
              ? "Message Sent!"
              : submitting
                ? "Sending..."
                : "Send Message"}
          </span>
          <Send className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5" />
        </button>
      </form>
    </motion.div>
  );
}

function FormField({
  label,
  name,
  type,
  placeholder,
  value,
  onChange,
  required = false,
}: {
  label: string;
  name: string;
  type: string;
  placeholder: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  required?: boolean;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-sm font-semibold text-slate-900 mb-2"
      >
        {label} {required && <span className="text-blue-600">*</span>}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        placeholder={placeholder}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-lg text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 transition-all duration-200"
      />
    </div>
  );
}