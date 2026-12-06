"use client";

import { useState } from "react";
import { ArrowRight, CalendarClock, CheckCircle, Sparkles } from "lucide-react";
import { academicLevels, deadlineOptions, quoteServices, referencingStyles } from "@/data/quote";
import { whatsappLink } from "@/config/site";

export default function QuoteEstimator() {
  const [service, setService] = useState(quoteServices[0].label);
  const [level, setLevel] = useState(academicLevels[1].label);
  const [deadline, setDeadline] = useState(deadlineOptions[1].label);
  const [style, setStyle] = useState(referencingStyles[0]);
  const [wordCount, setWordCount] = useState("1500");

  const selectedDeadline = deadlineOptions.find((opt) => opt.label === deadline) ?? deadlineOptions[1];

  const quoteMessage = [
    "Hi AssignmentBros! I'd like a free quote for:",
    `• Service: ${service}`,
    `• Level: ${level}`,
    `• Deadline: ${deadline}`,
    `• Referencing: ${style}`,
    wordCount.trim() ? `• Length / Scope: ${wordCount.trim()} words` : null,
  ]
    .filter(Boolean)
    .join("\n");

  return (
    <div className="rounded-3xl border border-gray-200/80 bg-white shadow-[0_8px_40px_rgba(0,0,0,0.06)] overflow-hidden">
      <div className="h-1 bg-gradient-to-r from-emerald-500 via-teal-400 to-emerald-600" />

      <div className="grid lg:grid-cols-[1.35fr_1fr]">
        {/* Left: Controls */}
        <div className="p-6 sm:p-8 lg:p-10 space-y-6">
          <div>
            <span className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2.5">
              1. Select Service
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {quoteServices.map((item) => {
                const active = item.label === service;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setService(item.label)}
                    className={`px-3 py-2.5 rounded-xl text-xs sm:text-sm font-semibold border transition-all cursor-pointer text-left ${
                      active
                        ? "bg-gray-900 text-white border-gray-900 shadow-sm"
                        : "bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-300 hover:bg-white"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <label htmlFor="quote-level" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                2. Academic Level
              </label>
              <select
                id="quote-level"
                value={level}
                onChange={(e) => setLevel(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              >
                {academicLevels.map((opt) => (
                  <option key={opt.id} value={opt.label}>
                    {opt.label}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="quote-style" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                3. Referencing Style
              </label>
              <select
                id="quote-style"
                value={style}
                onChange={(e) => setStyle(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              >
                {referencingStyles.map((refStyle) => (
                  <option key={refStyle} value={refStyle}>
                    {refStyle}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            <div>
              <span className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                4. Turnaround Window
              </span>
              <div className="grid grid-cols-2 gap-2">
                {deadlineOptions.map((opt) => {
                  const active = opt.label === deadline;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setDeadline(opt.label)}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                        active
                          ? "bg-emerald-600 text-white border-emerald-600"
                          : "bg-gray-50 text-gray-700 border-gray-200 hover:border-emerald-300"
                      }`}
                    >
                      {opt.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <label htmlFor="quote-words" className="block text-xs font-bold uppercase tracking-wider text-gray-500 mb-2">
                5. Approx. Word Count
              </label>
              <input
                id="quote-words"
                type="text"
                inputMode="numeric"
                value={wordCount}
                onChange={(e) => setWordCount(e.target.value)}
                placeholder="e.g. 2000 or 5 tasks"
                className="w-full px-3.5 py-2.5 rounded-xl border border-gray-200 bg-white text-sm text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-400"
              />
            </div>
          </div>
        </div>

        {/* Right: Summary & Action */}
        <div className="bg-gray-900 text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between">
          <div>
            <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider mb-3">
              <CalendarClock size={14} aria-hidden="true" />
              Instant Quote Summary
            </div>

            <h3 className="text-xl sm:text-2xl font-extrabold mb-1">{service}</h3>
            <p className="text-xs sm:text-sm text-gray-400 mb-6">{selectedDeadline.detail}</p>

            <dl className="space-y-3 text-sm border-y border-gray-800 py-5 mb-6">
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Academic Level</dt>
                <dd className="font-semibold text-right">{level}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Deadline</dt>
                <dd className="font-semibold text-emerald-400 text-right">{deadline}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="text-gray-400">Referencing</dt>
                <dd className="font-semibold text-right">{style}</dd>
              </div>
              {wordCount.trim() && (
                <div className="flex justify-between gap-4">
                  <dt className="text-gray-400">Scope</dt>
                  <dd className="font-semibold text-right">{wordCount.trim()} words</dd>
                </div>
              )}
            </dl>

            <ul className="space-y-2 text-xs text-gray-300 mb-6">
              <li className="flex items-center gap-2">
                <CheckCircle size={13} className="text-emerald-400 flex-shrink-0" aria-hidden="true" />
                Free plagiarism check &amp; formatting
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle size={13} className="text-emerald-400 flex-shrink-0" aria-hidden="true" />
                No upfront obligation — pay only if happy with the quote
              </li>
            </ul>
          </div>

          <a
            href={whatsappLink(quoteMessage)}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center justify-center gap-2.5 bg-emerald-500 hover:bg-emerald-400 text-gray-950 px-6 py-3.5 rounded-xl font-bold text-sm transition-all duration-200 shadow-lg w-full"
          >
            <Sparkles size={15} aria-hidden="true" />
            Get Exact Quote on WhatsApp
            <ArrowRight size={15} className="group-hover:translate-x-1 transition-transform" aria-hidden="true" />
          </a>
        </div>
      </div>
    </div>
  );
}
