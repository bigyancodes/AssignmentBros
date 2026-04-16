"use client";

import { useState, type FormEvent } from "react";
import { ArrowRight, CheckCircle, Send } from "lucide-react";
import { whatsappLink } from "@/config/site";

const inputClasses =
  "w-full px-3.5 py-2.5 rounded-lg border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400 transition-all";

export default function ContactForm() {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const lines = [
      `Hi AssignmentBros, I'm ${data.get("name")}.`,
      `Email: ${data.get("email")}`,
      data.get("subject") ? `Subject: ${data.get("subject")}` : null,
      "",
      String(data.get("message") ?? ""),
    ].filter((line) => line !== null);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSubmitted(true);
    form.reset();
  };

  return (
    <div className="rounded-2xl border border-gray-100 bg-gradient-to-br from-white to-gray-50/60 shadow-[0_2px_8px_rgba(0,0,0,0.04),0_8px_30px_rgba(0,0,0,0.05)] p-6 sm:p-8">
      <h3 className="text-lg font-bold text-gray-900 mb-1">Send Us a Message</h3>
      <p className="text-gray-500 text-xs mb-5">We&apos;ll get back to you shortly.</p>

      {submitted && (
        <div
          role="status"
          className="mb-4 flex items-center gap-2.5 rounded-xl bg-emerald-50 border border-emerald-200 px-4 py-3 text-xs font-medium text-emerald-800"
        >
          <CheckCircle size={15} className="text-emerald-600 flex-shrink-0" aria-hidden="true" />
          <span>WhatsApp opened with your message. Send it there for an instant reply.</span>
        </div>
      )}

      <form className="space-y-4" onSubmit={handleSubmit}>
        <div className="grid sm:grid-cols-2 gap-4">
          <div>
            <label htmlFor="contact-name" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Full Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              autoComplete="name"
              required
              placeholder="John Doe"
              className={inputClasses}
            />
          </div>
          <div>
            <label htmlFor="contact-email" className="block text-xs font-semibold text-gray-700 mb-1.5">
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              autoComplete="email"
              required
              placeholder="john@university.edu"
              className={inputClasses}
            />
          </div>
        </div>

        <div>
          <label htmlFor="contact-subject" className="block text-xs font-semibold text-gray-700 mb-1.5">
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            placeholder="e.g. Need help with Nursing Assignment"
            className={inputClasses}
          />
        </div>

        <div>
          <label htmlFor="contact-message" className="block text-xs font-semibold text-gray-700 mb-1.5">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            required
            rows={3}
            placeholder="Subject, deadline, word count, special requirements..."
            className={`${inputClasses} resize-none`}
          />
        </div>

        <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 pt-1">
          <button
            type="submit"
            className="group inline-flex items-center justify-center gap-2 bg-gray-900 hover:bg-gray-800 text-white px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 hover:-translate-y-0.5 shadow-lg cursor-pointer w-full sm:w-auto"
          >
            <Send size={14} aria-hidden="true" />
            Send Message
            <ArrowRight size={13} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </button>
          <p className="text-xs text-gray-400 text-center sm:text-left">
            Or <span className="font-semibold text-gray-600">WhatsApp</span> for instant reply
          </p>
        </div>
      </form>
    </div>
  );
}
