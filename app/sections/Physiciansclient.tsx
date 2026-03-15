"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { DOCTORS, SPECIALTIES } from "../data";

const EXTENDED_DOCTORS = DOCTORS.map((d, i) => ({
  ...d,
  education: ["Imperial College London", "Harvard Medical School", "Royal College of Physicians", "Johns Hopkins University", "Stanford University", "University of Toronto"][i % 6],
  languages: [["English", "Arabic"], ["English", "French"], ["English", "Arabic", "Hindi"], ["English", "German"], ["English", "Arabic", "Russian"], ["English", "Mandarin"]][i % 6],
  publications: [12, 28, 8, 34, 6, 19][i % 6],
  tagline: [
    "Transforming cardiac outcomes through innovation.",
    "Decoding the brain, one patient at a time.",
    "Beauty and medicine, perfectly balanced.",
    "Restoring movement, restoring life.",
    "Clarity of vision — in every sense.",
    "The art of prevention, perfected.",
  ][i % 6],
  dha_license: `DHA-${Math.floor(Math.random() * 1000000)}`,
}));

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}

export default function PhysiciansClient() {
  const [filter, setFilter] = useState("All");
  const [hovered, setHovered] = useState<string | null>(null);

  const filters = ["All", ...SPECIALTIES];
  const visible = filter === "All" ? EXTENDED_DOCTORS : EXTENDED_DOCTORS.filter((d) => d.specialty === filter);

  return (
    <main className="bg-gradient-to-b from-[#F0F5FA] to-white text-[#1A2634] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] pt-44 pb-24 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_80%_0%,#7EB9E8,transparent)]" />
          {/* Background monogram */}
          <div
            className="absolute -right-10 top-20 text-[25vw] font-light leading-none select-none pointer-events-none text-[#4F9CD9]/[0.03]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            DHA
          </div>
          {/* Dubai skyline silhouette */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A2634]/10 to-transparent" />
        </div>

        <div className="relative max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-end">
            <div>
              <motion.p {...fadeUp()} className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-5">
                Dubai · The Aevum Faculty
              </motion.p>
              <motion.h1
                {...fadeUp(0.1)}
                className="text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] tracking-tight text-[#1A2634]"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                Meet our<br /><span className="italic text-[#4F9CD9]">physicians</span>
              </motion.h1>
            </div>
            <motion.div {...fadeUp(0.2)} className="lg:pb-4">
              <p className="text-base font-light text-[#1A2634]/60 leading-relaxed mb-6 max-w-sm">
                Every specialist at Aevum has been selected not only for their clinical excellence, but for their humanity — their ability to see the person, not just the condition.
              </p>
              <div className="flex flex-wrap gap-2">
                {["24 Specialists", "12 Disciplines", "15k+ Patients", "DHA Licensed"].map((tag) => (
                  <span key={tag} className="px-4 py-1.5 border border-[#7EB9E8]/30 text-[10px] tracking-widest uppercase text-[#1A2634]/50">
                    {tag}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── FILTER BAR ───────────────────────────────────── */}
      <div className="sticky top-[72px] z-20 border-y border-[#7EB9E8]/20 bg-white/95 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 lg:px-10 py-4 flex items-center gap-3 overflow-x-auto scrollbar-hide">
          <span className="text-[9px] tracking-[0.25em] uppercase text-[#1A2634]/30 shrink-0 mr-2">Filter by</span>
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`shrink-0 px-4 py-2 text-[10px] tracking-[0.15em] uppercase border transition-all duration-300 rounded-[2px] ${
                filter === f
                  ? "bg-[#2C6B9E] border-[#2C6B9E] text-white"
                  : "border-[#7EB9E8]/30 text-[#1A2634]/50 hover:border-[#4F9CD9] hover:text-[#1A2634]"
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* ── DOCTORS GRID ─────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visible.map((doc, i) => (
                <motion.div
                  key={doc.id}
                  layout
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  onHoverStart={() => setHovered(doc.id)}
                  onHoverEnd={() => setHovered(null)}
                  className="relative group bg-white border border-[#7EB9E8]/20 overflow-hidden hover:border-[#4F9CD9] hover:shadow-xl transition-all duration-500 rounded-sm"
                >
                  {/* Top color accent */}
                  <div
                    className="h-1 w-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-r from-[#4F9CD9] to-[#7EB9E8]"
                  />

                  <div className="p-7">
                    {/* Avatar row */}
                    <div className="flex items-start justify-between mb-6">
                      <div className="relative">
                        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-[#7EB9E8] to-[#4F9CD9] border border-white flex items-center justify-center shadow-md">
                          <span
                            className="text-xl font-light text-white"
                            style={{ fontFamily: "'Cormorant Garamond', serif" }}
                          >
                            {doc.avatar}
                          </span>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full bg-white border border-[#4F9CD9] flex items-center justify-center">
                          <div className="w-2 h-2 rounded-full bg-[#4F9CD9]" />
                        </div>
                      </div>
                      <span className="text-[9px] tracking-[0.2em] uppercase text-[#1A2634]/40 border border-[#7EB9E8]/30 px-2.5 py-1 bg-[#F0F5FA]/50">
                        {doc.specialty}
                      </span>
                    </div>

                    {/* Name */}
                    <h3
                      className="text-[1.4rem] font-light text-[#1A2634] mb-1 leading-tight"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {doc.name}
                    </h3>
                    <p className="text-[11px] text-[#4F9CD9] tracking-wider mb-4">{doc.title}</p>
                    
                    {/* DHA License */}
                    <div className="mb-3 text-[8px] tracking-wider text-[#1A2634]/30 font-mono">
                      DHA: {(doc as typeof EXTENDED_DOCTORS[0]).dha_license}
                    </div>
                    
                    <p className="text-sm font-light text-[#1A2634]/60 leading-relaxed mb-6 italic">
                      "{doc.tagline}"
                    </p>

                    {/* Stats row */}
                    <div className="grid grid-cols-3 gap-3 mb-6 pt-4 border-t border-[#7EB9E8]/20">
                      {[
                        { label: "Experience", value: doc.experience },
                        { label: "Education", value: (doc as typeof EXTENDED_DOCTORS[0]).education?.split(" ").slice(-1)[0] },
                        { label: "Publications", value: `${(doc as typeof EXTENDED_DOCTORS[0]).publications}+` },
                      ].map((stat) => (
                        <div key={stat.label}>
                          <p className="text-[8px] tracking-widest uppercase text-[#1A2634]/30 mb-1">{stat.label}</p>
                          <p className="text-xs text-[#1A2634]/70">{stat.value}</p>
                        </div>
                      ))}
                    </div>

                    {/* Languages */}
                    <div className="flex gap-2 mb-6 flex-wrap">
                      {(doc as typeof EXTENDED_DOCTORS[0]).languages?.map((lang) => (
                        <span key={lang} className="text-[9px] tracking-wider uppercase text-[#1A2634]/50 bg-[#F0F5FA] px-2 py-1 rounded-sm">
                          {lang}
                        </span>
                      ))}
                    </div>

                    {/* CTA */}
                    <Link
                      href="/booking"
                      className="flex items-center justify-between w-full px-4 py-3 bg-[#2C6B9E] text-white text-[10px] tracking-[0.2em] uppercase hover:bg-[#4F9CD9] transition-all duration-400 rounded-sm shadow-md"
                    >
                      Book with {doc.name.split(" ")[1]}
                      <motion.span
                        animate={hovered === doc.id ? { x: 4 } : { x: 0 }}
                        className="text-base leading-none"
                      >
                        →
                      </motion.span>
                    </Link>
                    
                    {/* Arabic greeting for Arabic-speaking doctors */}
                    {(doc as typeof EXTENDED_DOCTORS[0]).languages?.includes("Arabic") && (
                      <div className="mt-2 text-right text-[10px] text-[#4F9CD9] font-arabic">
                        يتحدث العربية
                      </div>
                    )}
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {visible.length === 0 && (
            <div className="py-24 text-center text-[#1A2634]/30 text-sm font-light">No physicians found for this specialty.</div>
          )}
        </div>
      </section>

      {/* ── JOINING BAND ─────────────────────────────────── */}
      <section className="py-24 px-6 lg:px-10 bg-gradient-to-r from-[#1A2634] to-[#2C6B9E]">
        <div className="max-w-5xl mx-auto flex flex-col lg:flex-row items-center justify-between gap-10">
          <motion.div {...fadeUp()}>
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#7EB9E8] mb-3">For Clinicians</p>
            <h2
              className="text-3xl md:text-5xl font-light text-white"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Join our faculty
            </h2>
            <p className="mt-3 text-sm font-light text-white/70 max-w-md leading-relaxed">
              We are always seeking exceptional clinicians who share our values. If you are at the top of your field and believe in medicine done properly, we would like to hear from you.
            </p>
          </motion.div>
          <motion.div {...fadeUp(0.15)}>
            <Link
              href="/contact"
              className="inline-block px-10 py-4 bg-white text-[#1A2634] text-[11px] tracking-[0.2em] uppercase hover:bg-[#7EB9E8] hover:text-white transition-all duration-300 rounded-sm shadow-lg"
            >
              Get in touch
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── DUBAI ACCREDITATION ──────────────────────────── */}
      <section className="py-12 px-6 bg-white border-t border-[#7EB9E8]/20">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-center gap-8 text-xs text-[#1A2634]/50">
          <span className="flex items-center gap-2">🇦 Dubai Health Authority Licensed</span>
          <span className="w-px h-4 bg-[#7EB9E8]/30" />
          <span className="flex items-center gap-2">📍 Jumeirah Beach Road</span>
          <span className="w-px h-4 bg-[#7EB9E8]/30" />
          <span className="flex items-center gap-2">📞 +971 4 123 4567</span>
        </div>
      </section>
    </main>
  );
}