"use client";

import { useState, type FormEvent } from "react";
import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import Button from "@/components/ui/Button";

interface FormState {
  name: string;
  email: string;
  whatsapp: string;
  service: string;
  budget: string;
  message: string;
}

const initialState: FormState = {
  name: "",
  email: "",
  whatsapp: "",
  service: "Web Development",
  budget: "$500 - $1,500 (Placeholder)",
  message: "",
};

export default function ContactForm() {
  const [form, setForm] = useState<FormState>(initialState);
  const [error, setError] = useState<string>("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setError("Please fill in your name, email, and project details.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Please enter a valid email address.");
      return;
    }

    // TODO: Connect backend API / email service (e.g. Resend / Formspree / n8n webhook)
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.97 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
        className="flex flex-col items-center justify-center rounded-2xl border border-[#C7A34D]/40 bg-[#0F1410]/85 p-10 text-center"
      >
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#C7A34D]/15 text-[#C7A34D]">
          <CheckCircle2 className="h-7 w-7" strokeWidth={1.75} />
        </div>
        <h3 className="mt-5 font-heading text-xl font-bold text-[#FFFFFF]">
          Inquiry Received
        </h3>
        <p className="mt-2.5 max-w-md text-sm text-[#FFFFFF]/70">
          Thanks, {form.name}. We will review your brief and reply via email or
          WhatsApp shortly.
        </p>
        <div className="mt-6">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setForm(initialState);
              setSubmitted(false);
            }}
          >
            Send Another Message
          </Button>
        </div>
      </motion.div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-2xl border border-[#FFFFFF]/10 bg-[#0F1410]/80 p-6 sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
          >
            Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="Your name"
            className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#C7A34D] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
          >
            Email *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@company.com"
            className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#C7A34D] focus:outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-whatsapp"
            className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
          >
            WhatsApp Number
          </label>
          <input
            id="contact-whatsapp"
            type="tel"
            value={form.whatsapp}
            onChange={(e) => setForm({ ...form, whatsapp: e.target.value })}
            placeholder="+92 300 0000000"
            className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#C7A34D] focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-service"
            className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
          >
            Service Needed
          </label>
          <select
            id="contact-service"
            value={form.service}
            onChange={(e) => setForm({ ...form, service: e.target.value })}
            className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] focus:border-[#C7A34D] focus:outline-none"
          >
            <option value="Web Development">Web Development</option>
            <option value="Shopify Store">Shopify Store Development</option>
            <option value="Web Application">Web Applications</option>
            <option value="Graphic Design">Graphic Design</option>
            <option value="Video Editing">Video Editing</option>
            <option value="AI Automation">AI Automation</option>
            <option value="AI Support">AI Support (WhatsApp / Shopify / Email)</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-budget"
          className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
        >
          Budget Range (Placeholder)
        </label>
        <select
          id="contact-budget"
          value={form.budget}
          onChange={(e) => setForm({ ...form, budget: e.target.value })}
          className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] focus:border-[#C7A34D] focus:outline-none"
        >
          <option value="Under $500 (Placeholder)">Under $500 (Placeholder)</option>
          <option value="$500 - $1,500 (Placeholder)">$500 - $1,500 (Placeholder)</option>
          <option value="$1,500 - $3,500 (Placeholder)">$1,500 - $3,500 (Placeholder)</option>
          <option value="$3,500+ (Placeholder)">$3,500+ (Placeholder)</option>
        </select>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-2 block text-xs font-semibold tracking-wider text-[#FFFFFF]/80 uppercase"
        >
          Project Details *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us about your project, goals, and timeline..."
          className="w-full rounded-xl border border-[#FFFFFF]/15 bg-[#0F1410] px-4 py-3 text-sm text-[#FFFFFF] placeholder:text-[#FFFFFF]/35 focus:border-[#C7A34D] focus:outline-none"
        />
      </div>

      {error && (
        <p role="alert" className="text-sm text-[#C7A34D]">
          {error}
        </p>
      )}

      <Button type="submit" variant="primary" size="md" className="w-full sm:w-auto">
        <span>Send Message</span>
        <Send className="h-4 w-4" strokeWidth={1.75} />
      </Button>
    </form>
  );
}
