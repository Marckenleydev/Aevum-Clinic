"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import Link from "next/link";
import { MILESTONES, VALUES } from "../data";



function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 35 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-60px" },
    transition: { duration: 0.85, delay, ease: [0.25, 0.46, 0.45, 0.94] },
  };
}

export default function AboutClient() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ["start start", "end start"] });
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <main className="bg-gradient-to-b from-[#F0F5FA] to-white text-[#1A2634] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section ref={heroRef} className="relative min-h-[70vh] flex items-end pb-20 overflow-hidden">
        {/* Background layers */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_90%_70%_at_60%_0%,#7EB9E8,transparent_70%)]" />
          {/* Dubai skyline silhouette */}
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A2634]/20 to-transparent" />
          {/* Vertical rule lines */}
          {[15, 30, 50, 70, 85].map((p) => (
            <div key={p} className="absolute top-0 bottom-0 w-px bg-[#7EB9E8]/10" style={{ left: `${p}%` }} />
          ))}
          {/* Large decorative numeral */}
          <div
            className="absolute right-0 top-1/2 -translate-y-1/2 text-[30vw] font-light leading-none select-none pointer-events-none opacity-[0.03] text-[#4F9CD9]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            DX
          </div>
        </div>

        <motion.div style={{ y: heroY, opacity: heroOpacity }} className="relative w-full max-w-7xl mx-auto px-6 lg:px-10 pt-40">
          <motion.p {...fadeUp(0)} className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-6">
            Est. 2015 · Dubai
          </motion.p>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-[clamp(3rem,9vw,8rem)] font-light leading-[0.95] tracking-tight text-[#1A2634] mb-10"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Medicine as
            <br />
            it <span className="italic text-[#4F9CD9]">should be</span>
          </motion.h1>
          <motion.div {...fadeUp(0.2)} className="flex flex-col md:flex-row gap-8 md:gap-20 max-w-4xl">
            <p className="text-base font-light text-[#1A2634]/60 leading-relaxed md:max-w-sm">
              Aevum was founded on a simple, radical idea: that private medicine should be truly personal — 
              unhurried, uncompromising, and centred entirely on you.
            </p>
            <p className="text-base font-light text-[#1A2634]/50 leading-relaxed md:max-w-sm">
              Over a decade, that idea has grown into one of Dubai's most trusted private clinics, 
              caring for patients who expect — and deserve — more.
            </p>
          </motion.div>

          {/* Scroll line */}
          <motion.div {...fadeUp(0.4)} className="mt-16 flex items-center gap-4">
            <div className="h-px w-16 bg-gradient-to-r from-[#4F9CD9] to-transparent" />
            <span className="text-[10px] tracking-[0.25em] uppercase text-[#1A2634]/30">Our story</span>
          </motion.div>
        </motion.div>
      </section>

      {/* ── PHILOSOPHY ───────────────────────────────────── */}
      <section className="py-32 px-6 lg:px-10 relative bg-white">
        <div className="absolute left-0 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7EB9E8]/20 to-transparent ml-[10%]" />
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          <motion.div {...fadeUp()} className="lg:col-span-5 relative">
            {/* Dubai frame with Burj silhouette */}
            <div className="relative aspect-[3/4] border border-[#7EB9E8]/30 overflow-hidden rounded-sm shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#E6F0FA] via-[#F0F5FA] to-white" />
              {/* Abstract medical cross with Dubai touch */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative w-32 h-32">
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 w-px h-full bg-gradient-to-b from-transparent via-[#4F9CD9] to-transparent" />
                  <div className="absolute left-0 top-1/2 -translate-y-1/2 h-px w-full bg-gradient-to-r from-transparent via-[#4F9CD9] to-transparent" />
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-4 rounded-full border border-[#7EB9E8]/30"
                  />
                  <motion.div
                    animate={{ rotate: -360 }}
                    transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-8 rounded-full border border-[#4F9CD9]/20"
                  />
                </div>
              </div>
              {/* Corner accents - blue */}
              {[["top-3 left-3","border-t border-l"],["top-3 right-3","border-t border-r"],["bottom-3 left-3","border-b border-l"],["bottom-3 right-3","border-b border-r"]].map(([pos, border]) => (
                <div key={pos} className={`absolute ${pos} w-8 h-8 border-[#7EB9E8]/40 ${border}`} />
              ))}
              {/* Stats overlay with glass effect */}
              <div className="absolute bottom-0 left-0 right-0 p-6 border-t border-[#7EB9E8]/30 bg-white/80 backdrop-blur-sm">
                <div className="grid grid-cols-2 gap-4">
                  {[["10+","Years"], ["24","Specialists"], ["15k+","Patients"]].map(([n, l]) => (
                    <div key={l}>
                      <p className="text-2xl font-light text-[#2C6B9E]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{n}</p>
                      <p className="text-[10px] tracking-widest uppercase text-[#1A2634]/50">{l}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>

          <div className="lg:col-span-7 lg:col-start-6">
            <motion.p {...fadeUp()} className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-5">Our Philosophy</motion.p>
            <motion.h2
              {...fadeUp(0.1)}
              className="text-[clamp(2rem,4vw,3.5rem)] font-light leading-tight text-[#1A2634] mb-8"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Where science meets<br />
              <span className="italic text-[#4F9CD9]">human understanding</span>
            </motion.h2>
            <motion.div {...fadeUp(0.15)} className="space-y-5 mb-10">
              {[
                "At Aevum, we believe that exceptional healthcare begins with exceptional listening. Every patient who walks through our doors deserves time — time to be heard, time to be understood, and time for their physician to think carefully about their unique situation.",
                "We reject the conveyor-belt model of medicine. Our specialists are never rushed. Our consultations are never cut short. And our treatment decisions are never influenced by anything other than what is best for you.",
              ].map((text, i) => (
                <p key={i} className="text-base font-light text-[#1A2634]/60 leading-relaxed">{text}</p>
              ))}
            </motion.div>
            <motion.div {...fadeUp(0.2)}>
              <Link
                href="/booking"
                className="inline-flex items-center gap-3 px-7 py-4 bg-[#2C6B9E] border border-[#7EB9E8]/40 text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#4F9CD9] transition-all duration-400 rounded-sm shadow-lg hover:shadow-xl"
              >
                <span className="w-1 h-1 rounded-full bg-white" />
                Begin your journey
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── VALUES ───────────────────────────────────────── */}
      <section className="py-28 px-6 lg:px-10 bg-gradient-to-b from-[#F0F5FA] to-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                {...fadeUp(i * 0.1)}
                className="bg-white p-8 group hover:shadow-xl transition-all duration-500 border border-[#7EB9E8]/20 rounded-sm hover:border-[#4F9CD9]"
              >
                <p
                  className="text-[3.5rem] font-light text-[#7EB9E8] group-hover:text-[#4F9CD9] transition-colors duration-500 mb-6 leading-none"
                  style={{ fontFamily: "'Cormorant Garamond', serif" }}
                >
                  {v.symbol}
                </p>
                <h3 className="text-xl font-light text-[#1A2634] mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{v.title}</h3>
                <p className="text-sm font-light text-[#1A2634]/50 leading-relaxed">{v.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TIMELINE ─────────────────────────────────────── */}
      <section className="py-32 px-6 lg:px-10 relative overflow-hidden bg-white">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_80%_at_100%_50%,#E6F0FA,transparent)]" />
        <div className="max-w-7xl mx-auto relative">
          <motion.div {...fadeUp()} className="mb-16 text-center">
            <p className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-4">Our History</p>
            <h2
              className="text-[clamp(2.5rem,6vw,5rem)] font-light text-[#1A2634]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              A decade of<br /><span className="italic text-[#4F9CD9]">clinical distinction</span>
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline spine - blue gradient */}
            <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#7EB9E8] to-transparent md:-translate-x-px" />

            <div className="space-y-12">
              {MILESTONES.map((m, i) => (
                <motion.div
                  key={m.year}
                  {...fadeUp(i * 0.12)}
                  className={`relative flex flex-col md:flex-row gap-6 md:gap-0 ${i % 2 === 0 ? "md:flex-row-reverse" : ""}`}
                >
                  {/* Content */}
                  <div className={`md:w-[calc(50%-2rem)] ${i % 2 === 0 ? "md:pl-16" : "md:pr-16 md:text-right"} pl-10 md:pl-0`}>
                    <p
                      className="text-4xl font-light text-[#4F9CD9] mb-2 leading-none"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      {m.year}
                    </p>
                    <h3 className="text-lg font-light text-[#1A2634] mb-2">{m.title}</h3>
                    <p className="text-sm font-light text-[#1A2634]/50 leading-relaxed">{m.desc}</p>
                  </div>

                  {/* Dot */}
                  <div className="absolute left-0 md:left-1/2 top-3 w-4 h-4 rounded-full bg-white border-2 border-[#4F9CD9] md:-translate-x-2 -translate-x-1.5 shadow-md" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── DUBAI CONNECTION ─────────────────────────────── */}
      <section className="py-24 px-6 bg-gradient-to-b from-white to-[#F0F5FA]">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeUp()}>
              <p className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-4">Dubai · United Arab Emirates</p>
              <h2 className="text-4xl md:text-5xl font-light text-[#1A2634] mb-6" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Where world-class care<br />
                <span className="italic text-[#4F9CD9]">meets Arabian hospitality</span>
              </h2>
              <p className="text-base font-light text-[#1A2634]/60 leading-relaxed mb-6">
                Nestled in the heart of Jumeirah, our clinic combines the precision of modern medicine 
                with the warmth and generosity of Dubai's legendary hospitality.
              </p>
              <div className="flex items-center gap-4 text-sm text-[#1A2634]/50">
                <span className="flex items-center gap-2">📍 Jumeirah Beach Road</span>
                <span className="w-px h-4 bg-[#7EB9E8]/30" />
                <span className="flex items-center gap-2">📞 +971 4 123 4567</span>
              </div>
            </motion.div>
            <motion.div {...fadeUp(0.1)} className="relative h-[300px] rounded-sm overflow-hidden shadow-2xl">
              <div className="absolute inset-0 bg-gradient-to-br from-[#7EB9E8]/20 to-[#4F9CD9]/20" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  {/* <div className="text-6xl mb-2">🇦🇪</div> */}
                  <p className="text-[#1A2634]/40 text-sm">Dubai · United Arab Emirates</p>
                </div>
              </div>
              {/* Decorative pattern */}
              <div className="absolute inset-0 opacity-10" style={{
                backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M20 5 L20 35 M5 20 L35 20' stroke='%234F9CD9' stroke-width='0.5' fill='none' /%3E%3C/svg%3E")`,
                backgroundSize: '30px 30px'
              }} />
            </motion.div>
          </div>
        </div>
      </section>

      {/* ── CTA BAND ─────────────────────────────────────── */}
      <section className="py-24 px-6 bg-gradient-to-r from-[#1A2634] to-[#2C6B9E]">
        <div className="max-w-4xl mx-auto text-center">
          <motion.h2
            {...fadeUp()}
            className="text-[clamp(2.5rem,6vw,5rem)] font-light text-white mb-6"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Ready to experience<br /><span className="italic text-[#7EB9E8]">the difference?</span>
          </motion.h2>
          <motion.p {...fadeUp(0.1)} className="text-base font-light text-white/70 mb-10 max-w-xl mx-auto leading-relaxed">
            Your first consultation begins a relationship built on trust, precision, and genuine care.
          </motion.p>
          <motion.div {...fadeUp(0.2)} className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/booking" className="px-10 py-4 bg-white text-[#1A2634] text-[11px] tracking-[0.2em] uppercase hover:bg-[#7EB9E8] hover:text-white transition-all duration-300 rounded-sm shadow-lg">
              Book a Consultation
            </Link>
            <Link href="/physicians" className="px-10 py-4 border border-white/30 text-white text-[11px] tracking-[0.2em] uppercase hover:bg-white/10 transition-all duration-300 rounded-sm">
              Meet Our Physicians
            </Link>
          </motion.div>
        </div>
      </section>
    </main>
  );
}