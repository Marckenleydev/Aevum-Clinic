"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { SERVICESClient as SERVICES, PROCESS } from "../data";


function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-40px" },
    transition: { duration: 0.8, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}

export default function ServicesClient() {
  const [openId, setOpenId] = useState<string | null>("executive");

  const active = SERVICES.find((s) => s.id === openId);

  return (
    <main className="bg-gradient-to-b from-[#F0F5FA] to-white text-[#1A2634] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] flex items-end pb-20 pt-36 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_20%_0%,#7EB9E8,transparent)]" />
          {/* Horizontal rule system */}
          {[25, 50, 75].map((p) => (
            <div key={p} className="absolute left-0 right-0 h-px bg-[#7EB9E8]/10" style={{ top: `${p}%` }} />
          ))}
          <div className="absolute right-10 top-40 text-[20vw] font-light leading-none text-[#4F9CD9]/[0.03] select-none pointer-events-none" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
            DX
          </div>
          {/* Dubai skyline silhouette */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A2634]/10 to-transparent" />
        </div>
        <div className="relative max-w-7xl mx-auto w-full">
          <motion.p {...fadeUp()} className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-5">Dubai · Clinical Services</motion.p>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-[clamp(3rem,9vw,7.5rem)] font-light leading-[0.95] tracking-tight text-[#1A2634] mb-8"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Everything you<br />need, <span className="italic text-[#4F9CD9]">under one roof</span>
          </motion.h1>
          <motion.p {...fadeUp(0.2)} className="max-w-md text-base font-light text-[#1A2634]/60 leading-relaxed">
            Six pillars of private medicine, each delivered with the precision, depth, and humanity you deserve.
          </motion.p>
          
          {/* Dubai accent */}
          <motion.div {...fadeUp(0.3)} className="mt-8 flex items-center gap-3">
            {/* <span className="text-2xl">🇦🇪</span> */}
            <span className="text-xs text-[#1A2634]/40 tracking-wider">Jumeirah · Dubai Healthcare City</span>
          </motion.div>
        </div>
      </section>

      {/* ── ACCORDION ────────────────────────────────────── */}
      <section className="py-20 px-6 lg:px-10 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Left: list */}
          <div className="space-y-0 border-t border-[#7EB9E8]/20">
            {SERVICES.map((svc, i) => {
              const isOpen = openId === svc.id;
              return (
                <motion.div
                  key={svc.id}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.06 }}
                  className="border-b border-[#7EB9E8]/20"
                >
                  <button
                    onClick={() => setOpenId(isOpen ? null : svc.id)}
                    className="w-full flex items-center gap-4 py-6 text-left group"
                  >
                    <span className="text-[10px] tracking-widest text-[#1A2634]/30 font-mono w-6 shrink-0">{svc.code}</span>
                    <span className="text-2xl shrink-0" style={{ color: isOpen ? svc.color : "#1A2634/30" }}>{svc.icon}</span>
                    <span
                      className={`flex-1 text-xl font-light transition-colors duration-300 ${isOpen ? "text-[#1A2634]" : "text-[#1A2634]/50 group-hover:text-[#1A2634]"}`}
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {svc.title}
                    </span>
                    <div className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-300 ${isOpen ? "border-[#4F9CD9] bg-[#4F9CD9]/10 text-[#4F9CD9]" : "border-[#7EB9E8]/30 text-[#1A2634]/30"}`}>
                      {isOpen ? <Minus size={12} /> : <Plus size={12} />}
                    </div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="overflow-hidden"
                      >
                        <div className="pb-6 pl-14 pr-4">
                          <p className="text-sm font-light text-[#1A2634]/60 leading-relaxed mb-4">{svc.tagline}</p>
                          <div className="flex gap-6 text-xs">
                            <div>
                              <p className="text-[9px] tracking-widest uppercase text-[#1A2634]/40 mb-1">Duration</p>
                              <p className="text-[#1A2634]/70">{svc.duration}</p>
                            </div>
                            <div>
                              <p className="text-[9px] tracking-widest uppercase text-[#1A2634]/40 mb-1">From</p>
                              <p className="text-[#4F9CD9] font-medium">{svc.from}</p>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>

          {/* Right: detail panel */}
          <div className="lg:sticky lg:top-28">
            <AnimatePresence mode="wait">
              {active && (
                <motion.div
                  key={active.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.4 }}
                  className="border border-[#7EB9E8]/30 bg-white p-8 rounded-sm shadow-xl"
                >
                  <div className="flex items-center gap-4 mb-6">
                    <span className="text-4xl" style={{ color: active.color }}>{active.icon}</span>
                    <div>
                      <h3
                        className="text-2xl font-light text-[#1A2634]"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {active.title}
                      </h3>
                      <p className="text-xs text-[#1A2634]/50 mt-0.5 font-light italic">{active.tagline}</p>
                    </div>
                  </div>

                  <p className="text-sm font-light text-[#1A2634]/70 leading-relaxed mb-8">{active.desc}</p>

                  <div className="mb-8">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#4F9CD9] mb-4">What's included</p>
                    <ul className="space-y-2.5">
                      {active.includes.map((item) => (
                        <li key={item} className="flex items-start gap-3 text-sm font-light text-[#1A2634]/60">
                          <span className="mt-1.5 w-1.5 h-1.5 rounded-full shrink-0" style={{ background: active.color }} />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex items-center justify-between pt-6 border-t border-[#7EB9E8]/20">
                    <div>
                      <p className="text-[10px] tracking-widest uppercase text-[#1A2634]/40 mb-1">Starting from</p>
                      <p className="text-2xl font-light" style={{ fontFamily: "'Cormorant Garamond', serif", color: active.color }}>{active.from}</p>
                    </div>
                    <Link
                      href="/booking"
                      className="px-6 py-3 bg-[#2C6B9E] border border-[#7EB9E8]/40 text-white text-[10px] tracking-[0.2em] uppercase hover:bg-[#4F9CD9] transition-all duration-300 rounded-sm shadow-md"
                    >
                      Book this service
                    </Link>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>

      {/* ── PROCESS ──────────────────────────────────────── */}
      <section className="py-28 px-6 lg:px-10 relative bg-gradient-to-b from-[#F0F5FA] to-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_100%,#E6F0FA,transparent)]" />
        <div className="relative max-w-7xl mx-auto">
          <motion.div {...fadeUp()} className="mb-16 text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-4">How It Works</p>
            <h2 className="text-[clamp(2rem,5vw,4rem)] font-light text-[#1A2634]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              Simple, seamless, <span className="italic text-[#4F9CD9]">stress-free</span>
            </h2>
          </motion.div>
          
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {PROCESS.map((step, i) => (
              <motion.div
                key={step.n}
                {...fadeUp(i * 0.1)}
                className="bg-white p-8 group hover:shadow-xl transition-all duration-500 border border-[#7EB9E8]/20 rounded-sm relative"
              >
                {/* Connector line */}
                {i < PROCESS.length - 1 && (
                  <div className="hidden md:block absolute top-10 -right-3 w-6 h-px bg-[#4F9CD9]/30" />
                )}
                <p
                  className="text-[3.5rem] font-light text-[#7EB9E8] group-hover:text-[#4F9CD9] transition-colors duration-500 mb-6 leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {step.n}
                </p>
                <h3 className="text-lg font-light text-[#1A2634] mb-2">{step.title}</h3>
                <p className="text-sm font-light text-[#1A2634]/50 leading-relaxed">{step.desc}</p>
                
                {/* Dubai touch */}
                {i === 2 && (
                  <div className="mt-3 text-[10px] text-[#4F9CD9]/60 tracking-wider">📍 Jumeirah Clinic</div>
                )}
              </motion.div>
            ))}
          </div>
          
          <motion.div {...fadeUp(0.3)} className="mt-12 text-center">
            <Link
              href="/booking"
              className="inline-flex items-center gap-3 px-10 py-4 bg-[#2C6B9E] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#4F9CD9] transition-colors duration-300 rounded-sm shadow-lg"
            >
              <span>Schedule Your Appointment</span>
              {/* <span className="text-lg">🇦🇪</span> */}
            </Link>
          </motion.div>
        </div>
      </section>

      {/* ── DUBAI NOTE ───────────────────────────────────── */}
      <section className="py-16 px-6 bg-white border-t border-[#7EB9E8]/20">
        <div className="max-w-3xl mx-auto text-center">
          <motion.div {...fadeUp()} className="flex justify-center mb-4">
            <span className="text-4xl">✨</span>
          </motion.div>
          <motion.p {...fadeUp(0.1)} className="text-sm text-[#1A2634]/60 font-light leading-relaxed">
            All services are available at our Jumeirah clinic, with complimentary valet parking 
            and multilingual concierge support in Arabic, English, and Russian.
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="mt-4 flex items-center justify-center gap-4 text-xs text-[#4F9CD9]">
            <span>📍 Jumeirah Beach Road</span>
            <span className="w-px h-3 bg-[#7EB9E8]/30" />
            <span>📞 +971 4 123 4567</span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}