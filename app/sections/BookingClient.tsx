"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { DOCTORS } from "../data";
import { CheckCircle, ChevronRight, ChevronLeft, Calendar, Clock, User, FileText, Shield, Star } from "lucide-react";
import Link from "next/link";

interface FormData {
  doctor: string; date: string; time: string;
  fullName: string; email: string; phone: string;
  dob: string; insurance: string; notes: string;
}

const INIT: FormData = { doctor:"",date:"",time:"",fullName:"",email:"",phone:"",dob:"",insurance:"",notes:"" };

const STEPS = [
  { label: "Physician", icon: User },
  { label: "Date & Time", icon: Calendar },
  { label: "Your Details", icon: FileText },
  { label: "Review", icon: CheckCircle },
];

const FEATURES = [
  { icon: Shield, text: "Fully encrypted & confidential" },
  { icon: Star, text: "No referral required" },
  { icon: Clock, text: "Confirmed within 2 hours" },
  { icon: CheckCircle, text: "Free cancellation 24h prior" },
];

const inputClass = "w-full bg-white border border-[#7EB9E8]/30 text-[#1A2634] placeholder-[#1A2634]/30 px-4 py-3.5 text-sm font-light focus:border-[#4F9CD9] focus:ring-1 focus:ring-[#4F9CD9]/20 transition-all duration-300 rounded-sm outline-none";
const labelClass = "block text-[10px] tracking-[0.2em] uppercase text-[#1A2634]/50 mb-2";

const slide = {
  enter: (d: number) => ({ x: d > 0 ? 50 : -50, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? -50 : 50, opacity: 0 }),
};

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return <div><label className={labelClass}>{label}</label>{children}</div>;
}

export default function BookingClient() {
  const [step, setStep] = useState(0);
  const [dir, setDir] = useState(1);
  const [form, setForm] = useState<FormData>(INIT);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const doctor = DOCTORS.find((d) => d.id === form.doctor);
  const today = new Date().toISOString().split("T")[0];

  function set(k: keyof FormData, v: string) { setForm((f) => ({ ...f, [k]: v })); }
  function next() { setDir(1); setStep((s) => s + 1); }
  function back() { setDir(-1); setStep((s) => s - 1); }

  const canNext = [
    !!form.doctor,
    !!(form.date && form.time),
    !!(form.fullName && form.email && form.phone),
    true,
  ][step];

  async function submit() {
    setLoading(true); setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, specialty: doctor?.specialty, location: "Jumeirah, Dubai" }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Booking failed");
      setSuccess(true);
    } catch (e: unknown) {
      setError(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="bg-gradient-to-b from-[#F0F5FA] to-white text-[#1A2634] min-h-screen overflow-x-hidden">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_100%_0%,#7EB9E8,transparent)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_50%_at_0%_100%,#E6F0FA,transparent)]" />
        {/* Dubai skyline silhouette */}
        <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#1A2634]/5 to-transparent" />
      </div>

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10 pt-32 pb-24">
        {/* Page header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <p className="text-[10px] tracking-[0.3em] uppercase text-[#4F9CD9] mb-3">Dubai · Private Appointment</p>
          <h1
            className="text-[clamp(2.5rem,7vw,6rem)] font-light leading-[0.95] text-[#1A2634]"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Reserve your<br /><span className="italic text-[#4F9CD9]">consultation</span>
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 xl:grid-cols-3 gap-10">
          {/* ── LEFT SIDEBAR ───────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.15 }}
            className="xl:col-span-1 space-y-6"
          >
            {/* Step progress */}
            <div className="border border-[#7EB9E8]/30 bg-white p-6 rounded-sm shadow-md">
              <p className="text-[10px] tracking-[0.25em] uppercase text-[#1A2634]/40 mb-5">Your progress</p>
              <div className="space-y-4">
                {STEPS.map((s, i) => {
                  const done = i < step;
                  const current = i === step;
                  return (
                    <div key={s.label} className="flex items-center gap-3">
                      <div className={`w-7 h-7 rounded-full border flex items-center justify-center shrink-0 transition-all duration-300 ${done ? "bg-[#2C6B9E] border-[#2C6B9E]" : current ? "border-[#4F9CD9] bg-[#4F9CD9]/10" : "border-[#7EB9E8]/30"}`}>
                        {done ? (
                          <CheckCircle size={12} className="text-white" />
                        ) : (
                          <s.icon size={11} className={current ? "text-[#4F9CD9]" : "text-[#1A2634]/30"} />
                        )}
                      </div>
                      <div>
                        <p className={`text-xs font-light transition-colors duration-300 ${current ? "text-[#1A2634]" : done ? "text-[#2C6B9E]" : "text-[#1A2634]/30"}`}>
                          {s.label}
                        </p>
                        {current && <p className="text-[9px] tracking-wider text-[#4F9CD9]/70 mt-0.5">In progress</p>}
                        {done && <p className="text-[9px] tracking-wider text-[#2C6B9E]/70 mt-0.5">Complete</p>}
                      </div>
                    </div>
                  );
                })}
              </div>
              {/* Progress bar */}
              <div className="mt-6 h-0.5 bg-[#7EB9E8]/20 rounded-full overflow-hidden">
                <motion.div
                  animate={{ width: `${(step / (STEPS.length - 1)) * 100}%` }}
                  className="h-full bg-gradient-to-r from-[#2C6B9E] to-[#7EB9E8] rounded-full"
                  transition={{ duration: 0.5 }}
                />
              </div>
              <p className="text-[9px] tracking-widest uppercase text-[#1A2634]/30 mt-2">Step {step + 1} of {STEPS.length}</p>
            </div>

            {/* Selected doctor preview */}
            <AnimatePresence>
              {doctor && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="border border-[#4F9CD9]/30 bg-white p-5 rounded-sm shadow-md"
                >
                  <p className="text-[10px] tracking-[0.2em] uppercase text-[#4F9CD9] mb-4">Selected Physician</p>
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-11 h-11 rounded-full bg-gradient-to-br from-[#7EB9E8] to-[#4F9CD9] border border-white flex items-center justify-center shrink-0 shadow-sm">
                      <span className="text-sm text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{doctor.avatar}</span>
                    </div>
                    <div>
                      <p className="text-sm text-[#1A2634] font-light">{doctor.name}</p>
                      <p className="text-[10px] text-[#4F9CD9] tracking-wider">{doctor.specialty}</p>
                    </div>
                  </div>
                  {form.date && form.time && (
                    <div className="flex gap-3 pt-3 border-t border-[#7EB9E8]/30">
                      <div className="flex-1 text-center">
                        <p className="text-[9px] tracking-widest uppercase text-[#1A2634]/40">Date</p>
                        <p className="text-xs text-[#1A2634]/70 mt-1">{form.date}</p>
                      </div>
                      <div className="w-px bg-[#7EB9E8]/30" />
                      <div className="flex-1 text-center">
                        <p className="text-[9px] tracking-widest uppercase text-[#1A2634]/40">Time</p>
                        <p className="text-xs text-[#1A2634]/70 mt-1">{form.time}</p>
                      </div>
                    </div>
                  )}
                </motion.div>
              )}
            </AnimatePresence>

            {/* Trust signals */}
            <div className="border border-[#7EB9E8]/30 bg-white p-5 rounded-sm space-y-3 shadow-md">
              <p className="text-[10px] tracking-[0.2em] uppercase text-[#1A2634]/40 mb-4">Why Aevum Dubai</p>
              {FEATURES.map((f) => (
                <div key={f.text} className="flex items-center gap-3">
                  <f.icon size={12} className="text-[#4F9CD9] shrink-0" />
                  <span className="text-xs font-light text-[#1A2634]/60">{f.text}</span>
                </div>
              ))}
              <div className="pt-2 mt-2 border-t border-[#7EB9E8]/20 flex items-center gap-2 text-[10px] text-[#1A2634]/40">
                <span>🇦🇪 DHA Licensed</span>
                <span className="w-px h-3 bg-[#7EB9E8]/30" />
                <span>📍 Jumeirah</span>
              </div>
            </div>
          </motion.div>

          {/* ── MAIN FORM ──────────────────────────────── */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="xl:col-span-2"
          >
            <div className="border border-[#7EB9E8]/30 bg-white p-8 md:p-10 rounded-sm shadow-xl min-h-[560px] flex flex-col">
              {success ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex-1 flex flex-col items-center justify-center text-center gap-6"
                >
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    transition={{ type: "spring", stiffness: 250, delay: 0.15 }}
                    className="relative"
                  >
                    <div className="w-24 h-24 rounded-full bg-[#F0F5FA] border border-[#4F9CD9] flex items-center justify-center">
                      <CheckCircle size={40} className="text-[#4F9CD9]" />
                    </div>
                    <motion.div
                      animate={{ scale: [1, 1.5, 1], opacity: [0.4, 0, 0.4] }}
                      transition={{ duration: 2, repeat: Infinity }}
                      className="absolute inset-0 rounded-full border border-[#4F9CD9]/30"
                    />
                  </motion.div>

                  <div>
                    <h2
                      className="text-4xl font-light text-[#1A2634] mb-3"
                      style={{ fontFamily: "'Cormorant Garamond', serif" }}
                    >
                      Appointment Confirmed
                    </h2>
                    <p className="text-sm font-light text-[#1A2634]/60 max-w-sm leading-relaxed">
                      Your consultation with <strong className="text-[#1A2634]">{doctor?.name}</strong> on{" "}
                      <strong className="text-[#1A2634]">{form.date}</strong> at{" "}
                      <strong className="text-[#1A2634]">{form.time}</strong> is confirmed at our Jumeirah clinic. A confirmation will be sent to{" "}
                      <strong className="text-[#1A2634]">{form.email}</strong>.
                    </p>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-[#4F9CD9] mt-2">
                    <span>🇦🇪</span>
                    <span>Jumeirah Beach Road, Dubai</span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-4 mt-2">
                    <button
                      onClick={() => { setForm(INIT); setStep(0); setSuccess(false); }}
                      className="px-7 py-3 border border-[#4F9CD9]/40 text-[#4F9CD9] text-[10px] tracking-widest uppercase hover:bg-[#4F9CD9]/10 transition-colors rounded-sm"
                    >
                      Book Another
                    </button>
                    <Link href="/" className="px-7 py-3 bg-[#2C6B9E] text-white text-[10px] tracking-widest uppercase hover:bg-[#4F9CD9] transition-colors text-center rounded-sm shadow-md">
                      Return Home
                    </Link>
                  </div>
                </motion.div>
              ) : (
                <>
                  {/* Step header */}
                  <div className="mb-8 pb-6 border-b border-[#7EB9E8]/20">
                    <div className="flex items-center gap-3">
                      {(() => { const S = STEPS[step]; return <S.icon size={18} className="text-[#4F9CD9]" />; })()}
                      <h2
                        className="text-2xl font-light text-[#1A2634]"
                        style={{ fontFamily: "'Cormorant Garamond', serif" }}
                      >
                        {STEPS[step].label}
                      </h2>
                    </div>
                  </div>

                  {/* Step content */}
                  <div className="flex-1">
                    <AnimatePresence mode="wait" custom={dir}>
                      <motion.div
                        key={step}
                        custom={dir}
                        variants={slide}
                        initial="enter"
                        animate="center"
                        exit="exit"
                        transition={{ duration: 0.3 }}
                      >
                        {/* Step 0: Doctor select */}
                        {step === 0 && (
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {DOCTORS.map((doc) => (
                              <button
                                key={doc.id}
                                onClick={() => set("doctor", doc.id)}
                                className={`p-4 border text-left transition-all duration-300 rounded-sm ${
                                  form.doctor === doc.id
                                    ? "border-[#4F9CD9] bg-[#F0F5FA] shadow-md"
                                    : "border-[#7EB9E8]/30 hover:border-[#4F9CD9] bg-white hover:shadow-sm"
                                }`}
                              >
                                <div className="flex items-center gap-3 mb-2">
                                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#7EB9E8] to-[#4F9CD9] flex items-center justify-center shrink-0">
                                    <span className="text-xs text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{doc.avatar}</span>
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-sm text-[#1A2634] font-light truncate">{doc.name}</p>
                                    <p className="text-[10px] text-[#4F9CD9] tracking-wider">{doc.specialty}</p>
                                  </div>
                                </div>
                                <p className="text-xs text-[#1A2634]/50 font-light pl-[52px]">{doc.experience} experience</p>
                                {doc.languages?.includes("Arabic") && (
                                  <p className="text-[8px] text-[#4F9CD9]/70 pl-[52px] mt-1">يتحدث العربية</p>
                                )}
                              </button>
                            ))}
                          </div>
                        )}

                        {/* Step 1: Date & Time */}
                        {step === 1 && doctor && (
                          <div className="space-y-7">
                            <Field label="Preferred Date">
                              <input type="date" min={today} value={form.date} onChange={(e) => { set("date", e.target.value); set("time",""); }} className={inputClass} />
                            </Field>
                            <AnimatePresence>
                              {form.date && (
                                <motion.div initial={{ opacity:0,y:8 }} animate={{ opacity:1,y:0 }}>
                                  <Field label={`Available slots — Dr. ${doctor.name.split(" ")[1]}`}>
                                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 mt-1">
                                      {doctor.slots.map((slot) => (
                                        <button
                                          key={slot}
                                          onClick={() => set("time", slot)}
                                          className={`py-3 text-xs tracking-wide border transition-all duration-200 rounded-sm ${
                                            form.time === slot 
                                              ? "bg-[#2C6B9E] border-[#2C6B9E] text-white shadow-md" 
                                              : "border-[#7EB9E8]/30 text-[#1A2634]/60 hover:border-[#4F9CD9] hover:text-[#1A2634] bg-white"
                                          }`}
                                        >
                                          {slot}
                                        </button>
                                      ))}
                                    </div>
                                  </Field>
                                </motion.div>
                              )}
                            </AnimatePresence>
                          </div>
                        )}

                        {/* Step 2: Patient details */}
                        {step === 2 && (
                          <div className="space-y-6">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <Field label="Full Name">
                                <input placeholder="Alexandra Morrison" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} className={inputClass} />
                              </Field>
                              <Field label="Date of Birth">
                                <input type="date" value={form.dob} onChange={(e) => set("dob", e.target.value)} className={inputClass} />
                              </Field>
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                              <Field label="Email Address">
                                <input type="email" placeholder="alex@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputClass} />
                              </Field>
                              <Field label="Phone Number">
                                <input type="tel" placeholder="+971 50 123 4567" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass} />
                              </Field>
                            </div>
                            <Field label="Insurance Provider (optional)">
                              <input placeholder="e.g. Daman, AXA, Bupa, Self-pay" value={form.insurance} onChange={(e) => set("insurance", e.target.value)} className={inputClass} />
                            </Field>
                            <Field label="Notes for the physician (optional)">
                              <textarea rows={3} placeholder="Briefly describe your symptoms, concerns, or reason for consultation..." value={form.notes} onChange={(e) => set("notes", e.target.value)} className={inputClass + " resize-none"} />
                            </Field>
                          </div>
                        )}

                        {/* Step 3: Review */}
                        {step === 3 && doctor && (
                          <div className="space-y-5">
                            <div className="p-5 border border-[#4F9CD9]/30 bg-[#F0F5FA] rounded-sm">
                              <p className="text-[10px] tracking-[0.2em] uppercase text-[#4F9CD9] mb-4">Appointment Details</p>
                              {[
                                { l: "Physician", v: doctor.name },
                                { l: "Specialty", v: doctor.specialty },
                                { l: "Date", v: form.date },
                                { l: "Time", v: form.time },
                                { l: "Location", v: "Jumeirah Clinic, Dubai" },
                              ].map(({ l, v }) => (
                                <div key={l} className="flex justify-between py-2.5 border-b border-[#7EB9E8]/20 last:border-0">
                                  <span className="text-[10px] tracking-widest uppercase text-[#1A2634]/40">{l}</span>
                                  <span className="text-sm text-[#1A2634]/80 font-light">{v}</span>
                                </div>
                              ))}
                            </div>
                            <div className="p-5 border border-[#7EB9E8]/30 bg-white rounded-sm">
                              <p className="text-[10px] tracking-[0.2em] uppercase text-[#1A2634]/50 mb-4">Patient Details</p>
                              {[
                                { l: "Name", v: form.fullName },
                                { l: "Email", v: form.email },
                                { l: "Phone", v: form.phone },
                                ...(form.insurance ? [{ l: "Insurance", v: form.insurance }] : []),
                              ].map(({ l, v }) => (
                                <div key={l} className="flex justify-between py-2.5 border-b border-[#7EB9E8]/20 last:border-0">
                                  <span className="text-[10px] tracking-widest uppercase text-[#1A2634]/40">{l}</span>
                                  <span className="text-sm text-[#1A2634]/70 font-light">{v}</span>
                                </div>
                              ))}
                            </div>
                            {form.notes && (
                              <div className="p-4 border border-[#7EB9E8]/30 rounded-sm bg-white">
                                <p className="text-[10px] tracking-widest uppercase text-[#1A2634]/40 mb-2">Notes</p>
                                <p className="text-sm font-light text-[#1A2634]/60 leading-relaxed">{form.notes}</p>
                              </div>
                            )}
                            {error && <p className="text-red-500 text-sm font-light">{error}</p>}
                            <p className="text-xs font-light text-[#1A2634]/40 leading-relaxed">
                              By confirming, you agree to our{" "}
                              <Link href="#" className="text-[#4F9CD9] hover:underline">Privacy Policy</Link>{" "}
                              and{" "}
                              <Link href="#" className="text-[#4F9CD9] hover:underline">Terms of Service</Link>.
                            </p>
                          </div>
                        )}
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Navigation */}
                  <div className="flex justify-between mt-8 pt-6 border-t border-[#7EB9E8]/20">
                    <button
                      onClick={back}
                      disabled={step === 0}
                      className="flex items-center gap-2 px-5 py-3 border border-[#7EB9E8]/30 text-[10px] tracking-widest uppercase text-[#1A2634]/50 hover:text-[#1A2634] hover:border-[#4F9CD9] transition-all disabled:opacity-20 disabled:cursor-not-allowed rounded-sm"
                    >
                      <ChevronLeft size={13} /> Back
                    </button>

                    {step < 3 ? (
                      <button
                        onClick={next}
                        disabled={!canNext}
                        className="group flex items-center gap-2 px-8 py-3 bg-[#2C6B9E] text-white text-[10px] tracking-widest uppercase hover:bg-[#4F9CD9] transition-colors disabled:opacity-30 disabled:cursor-not-allowed rounded-sm shadow-md"
                      >
                        Continue <ChevronRight size={13} />
                      </button>
                    ) : (
                      <button
                        onClick={submit}
                        disabled={loading}
                        className="flex items-center gap-2.5 px-8 py-3 bg-[#2C6B9E] text-white text-[10px] tracking-widest uppercase hover:bg-[#4F9CD9] transition-colors disabled:opacity-50 rounded-sm shadow-md"
                      >
                        {loading ? (
                          <>
                            <motion.div animate={{ rotate: 360 }} transition={{ duration: 1, repeat: Infinity, ease: "linear" }} className="w-3.5 h-3.5 border border-white/30 border-t-white rounded-full" />
                            Processing
                          </>
                        ) : (
                          <>Confirm Appointment <CheckCircle size={13} /></>
                        )}
                      </button>
                    )}
                  </div>
                </>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </main>
  );
}