"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { Send, MapPin, Phone, Mail, Clock } from "lucide-react";

const ENQUIRY_TYPES = [
  "New Patient Appointment",
  "Existing Patient Query",
  "Insurance & Billing",
  "Join Our Faculty",
  "Media & Press",
  "General Enquiry",
];

const INFO = [
  { icon: MapPin, label: "Address", lines: ["Jumeirah Beach Road", "Dubai, UAE" ] },
  { icon: Phone, label: "Telephone", lines: ["+971 4 123 4567", "Sat–Thu, 8am–8pm"] },
  { icon: Mail, label: "Email", lines: ["appointments@aevum.ae", "Response within 2 hours"] },
  { icon: Clock, label: "Hours", lines: ["Saturday–Thursday: 8am – 8pm", "Friday: 9am – 1pm"] },
];

function fadeUp(delay = 0) {
  return {
    initial: { opacity: 0, y: 30 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true },
    transition: { duration: 0.8, delay },
  };
}

const inputClass = `w-full bg-transparent border-b border-[#7EB9E8]/30 py-4 text-sm text-[#1A2634] font-light placeholder-[#1A2634]/30 focus:border-[#4F9CD9] focus:outline-none transition-colors duration-300`;

export default function ContactClient() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", enquiry: "", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  function set(k: string, v: string) { setForm((f) => ({ ...f, [k]: v })); }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1400));
    setSubmitted(true);
    setLoading(false);
  }

  return (
    <main className="bg-gradient-to-b from-[#F0F5FA] to-white text-[#1A2634] overflow-x-hidden">

      {/* ── HERO ─────────────────────────────────────────── */}
      <section className="relative min-h-[70vh] pt-44 pb-16 px-6 lg:px-10 overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_70%_at_0%_0%,#7EB9E8,transparent)]" />
        <div
          className="absolute right-0 bottom-0 text-[22vw] font-light leading-none select-none pointer-events-none text-[#4F9CD9]/[0.03]"
          style={{ fontFamily: "'Cormorant Garamond', serif" }}
        >
          DX
        </div>
        {/* Dubai skyline silhouette */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A2634]/5 to-transparent" />
        
        <div className="relative max-w-7xl mx-auto">
          <motion.p {...fadeUp()} className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-5">Dubai · Get In Touch</motion.p>
          <motion.h1
            {...fadeUp(0.1)}
            className="text-[clamp(3.5rem,10vw,9rem)] font-light leading-[0.9] tracking-tight text-[#1A2634]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Let's<br /><span className="italic text-[#4F9CD9]">talk</span>
          </motion.h1>
        </div>
      </section>

      {/* ── SPLIT LAYOUT ─────────────────────────────────── */}
      <section className="py-16 px-6 lg:px-10">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-16">

          {/* Left info panel */}
          <motion.div {...fadeUp()} className="lg:col-span-2 space-y-10">
            <div>
              <p className="text-sm font-light text-[#1A2634]/60 leading-relaxed max-w-xs">
                Whether you're a new patient, an existing one, or a clinician interested in joining Aevum — we'd love to hear from you.
              </p>
            </div>

            <div className="space-y-8">
              {INFO.map((item) => (
                <div key={item.label} className="flex gap-4 group">
                  <div className="w-9 h-9 rounded-full border border-[#7EB9E8]/30 flex items-center justify-center shrink-0 group-hover:border-[#4F9CD9] transition-colors duration-300 bg-white">
                    <item.icon size={14} className="text-[#4F9CD9]" />
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-[#1A2634]/40 mb-1">{item.label}</p>
                    {item.lines.map((l, i) => (
                      <p key={i} className={`text-sm font-light ${i === 0 ? "text-[#1A2634]" : "text-[#1A2634]/50"}`}>{l}</p>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Decorative divider */}
            <div className="flex items-center gap-4 pt-4">
              <div className="h-px flex-1 bg-gradient-to-r from-[#4F9CD9]/30 to-transparent" />
              <span className="text-[#4F9CD9] text-xs"></span>
            </div>

            {/* Emergency note - Dubai specific */}
            <div className="p-5 border border-[#4F9CD9]/20 bg-[#F0F5FA] rounded-sm">
              <p className="text-[10px] tracking-widest uppercase text-[#4F9CD9] mb-2">Medical Emergency</p>
              <p className="text-xs font-light text-[#1A2634]/60 leading-relaxed">
                For life-threatening emergencies, please call <strong className="text-[#1A2634]">998</strong> or attend your nearest hospital. Aevum is a private clinic and does not operate emergency services.
              </p>
            </div>
          </motion.div>

          {/* Right: form */}
          <motion.div {...fadeUp(0.15)} className="lg:col-span-3">
            <div className="border border-[#7EB9E8]/30 bg-white p-8 md:p-10 rounded-sm shadow-xl">
              <AnimatePresence mode="wait">
                {submitted ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex flex-col items-center text-center py-12 gap-6"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 200, delay: 0.1 }}
                      className="w-16 h-16 rounded-full bg-[#F0F5FA] border border-[#4F9CD9] flex items-center justify-center"
                    >
                      <Send size={22} className="text-[#4F9CD9]" />
                    </motion.div>
                    <h3
                      className="text-3xl font-light text-[#1A2634]"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Message Received
                    </h3>
                    <p className="text-sm font-light text-[#1A2634]/60 max-w-sm leading-relaxed">
                      Thank you for reaching out. A member of our patient services team will respond to you at <strong className="text-[#1A2634]">{form.email}</strong> within two business hours.
                    </p>
                    <button
                      onClick={() => { setForm({ name:"",email:"",phone:"",enquiry:"",message:"" }); setSubmitted(false); }}
                      className="mt-2 text-xs tracking-widest uppercase text-[#4F9CD9] border-b border-[#4F9CD9]/40 pb-0.5 hover:border-[#4F9CD9] transition-colors"
                    >
                      Send another
                    </button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} className="space-y-8">
                    <h2
                      className="text-2xl font-light text-[#1A2634] mb-2"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Send us a message
                    </h2>
                    <p className="text-xs font-light text-[#1A2634]/50 -mt-4">All fields are treated with complete confidentiality.</p>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <input
                          required
                          placeholder="Full name"
                          value={form.name}
                          onChange={(e) => set("name", e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <input
                          required
                          type="email"
                          placeholder="Email address"
                          value={form.email}
                          onChange={(e) => set("email", e.target.value)}
                          className={inputClass}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                      <div>
                        <input
                          placeholder="Phone (optional)"
                          value={form.phone}
                          onChange={(e) => set("phone", e.target.value)}
                          className={inputClass}
                        />
                      </div>
                      <div>
                        <select
                          required
                          value={form.enquiry}
                          onChange={(e) => set("enquiry", e.target.value)}
                          className={inputClass + " cursor-pointer"}
                          style={{ appearance: "none", backgroundImage: "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='%231A2634' stroke-width='2'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E\")", backgroundRepeat: "no-repeat", backgroundPosition: "right 0 center" }}
                        >
                          <option value="" disabled>Nature of enquiry</option>
                          {ENQUIRY_TYPES.map((t) => <option key={t} value={t}>{t}</option>)}
                        </select>
                      </div>
                    </div>

                    <div>
                      <textarea
                        required
                        rows={5}
                        placeholder="Your message..."
                        value={form.message}
                        onChange={(e) => set("message", e.target.value)}
                        className={inputClass + " resize-none"}
                      />
                    </div>

                    <div className="flex items-center justify-between pt-4">
                      <p className="text-[10px] tracking-wider text-[#1A2634]/40 font-light max-w-[180px]">
                        We typically respond within 2 business hours.
                      </p>
                      <button
                        type="submit"
                        disabled={loading}
                        className="group flex items-center gap-3 px-8 py-4 bg-[#2C6B9E] text-white text-[11px] tracking-[0.2em] uppercase hover:bg-[#4F9CD9] transition-colors duration-300 disabled:opacity-50 rounded-sm shadow-md"
                      >
                        {loading ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-3.5 h-3.5 border border-white/40 border-t-white rounded-full" />
                            Sending
                          </>
                        ) : (
                          <>
                            Send message
                            <motion.span animate={{}} className="group-hover:translate-x-1 transition-transform duration-300 inline-block">→</motion.span>
                          </>
                        )}
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── MAP PLACEHOLDER ──────────────────────────────── */}
      <section className="py-16 px-6 lg:px-10 pb-32">
        <div className="max-w-7xl mx-auto">
          <motion.div
            {...fadeUp()}
            className="relative border border-[#7EB9E8]/30 overflow-hidden h-64 md:h-80 rounded-sm shadow-xl"
            style={{ background: "linear-gradient(135deg, #F0F5FA 0%, #E6F0FA 50%, #FFFFFF 100%)" }}
          >
            {/* Faux map grid - blue */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: "linear-gradient(rgba(79,156,217,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(79,156,217,0.3) 1px, transparent 1px)",
                backgroundSize: "40px 40px",
              }}
            />
            {/* Streets - blue */}
            {[["20%","0%","0%","100%"],["50%","0%","0%","100%"],["75%","0%","0%","100%"],["0%","35%","100%","0%"],["0%","65%","100%","0%"]].map(([l,t,r,b], i) => (
              <div key={i} className="absolute bg-[#4F9CD9]/20" style={{ left: l, top: t, right: r, bottom: b, width: r === "0%" ? 1 : "auto", height: b === "0%" ? 1 : "auto" }} />
            ))}
            {/* Pin - blue */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                className="w-4 h-4 rounded-full bg-[#4F9CD9] shadow-[0_0_20px_rgba(79,156,217,0.8)] mb-1"
              />
              <div className="w-px h-6 bg-gradient-to-b from-[#4F9CD9] to-transparent" />
              <div className="mt-2 px-3 py-1.5 bg-white/90 border border-[#4F9CD9]/40 text-[10px] tracking-wider whitespace-nowrap rounded-sm shadow-md">
                <span className="flex items-center gap-2">
                   Jumeirah Beach Road, Dubai
                </span>
              </div>
            </div>
            
            {/* Dubai landmarks - abstract */}
            <div className="absolute bottom-4 right-4 text-xs text-[#1A2634]/20 font-mono">
              Burj Al Arab • Jumeirah
            </div>
          </motion.div>
          
          {/* Dubai accreditation */}
          <motion.div {...fadeUp(0.1)} className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-[#1A2634]/50">
            <span className="flex items-center gap-2">🇦 Dubai Health Authority Licensed</span>
            <span className="w-px h-4 bg-[#7EB9E8]/30" />
            <span className="flex items-center gap-2">📍 Jumeirah Beach Road</span>
            <span className="w-px h-4 bg-[#7EB9E8]/30" />
            <span className="flex items-center gap-2">📞 +971 4 123 4567</span>
          </motion.div>
        </div>
      </section>
    </main>
  );
}