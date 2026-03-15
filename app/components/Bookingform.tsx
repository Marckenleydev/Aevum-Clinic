"use client";
import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";

import { CheckCircle, ChevronRight, ChevronLeft, Calendar, Clock, User, FileText } from "lucide-react";
import { DOCTORS } from "../data";

interface FormData {
  doctor: string;
  date: string;
  time: string;
  fullName: string;
  email: string;
  phone: string;
  notes: string;
}

const INITIAL: FormData = {
  doctor: "", date: "", time: "",
  fullName: "", email: "", phone: "", notes: "",
};

const STEP_LABELS = ["Select Doctor", "Pick Date & Time", "Your Details", "Confirm"];

function StepDots({ step }: { step: number }) {
  return (
    <div className="flex items-center gap-3 mb-10">
      {STEP_LABELS.map((label, i) => (
        <div key={label} className="flex items-center gap-3">
          <div className="flex flex-col items-center gap-1.5">
            <motion.div
              animate={{
                backgroundColor: i < step ? "#267540" : i === step ? "#3A9B5A" : "transparent",
                borderColor: i <= step ? "#3A9B5A" : "rgba(255,255,255,0.15)",
              }}
              className="w-6 h-6 rounded-full border flex items-center justify-center text-[10px]"
            >
              {i < step ? (
                <CheckCircle size={12} className="text-white" />
              ) : (
                <span className={i === step ? "text-white" : "text-white/30"}>{i + 1}</span>
              )}
            </motion.div>
            <span className={`text-[9px] tracking-widest uppercase hidden sm:block ${i === step ? "text-[#5CBD7A]" : "text-white/30"}`}>
              {label}
            </span>
          </div>
          {i < STEP_LABELS.length - 1 && (
            <div className="w-8 md:w-16 h-px mb-4" style={{ background: i < step ? "#267540" : "rgba(255,255,255,0.1)" }} />
          )}
        </div>
      ))}
    </div>
  );
}

const slideVariants = {
  enter: (dir: number) => ({ x: dir > 0 ? 40 : -40, opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir > 0 ? -40 : 40, opacity: 0 }),
};

function FieldWrapper({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label className="text-[10px] tracking-[0.2em] uppercase text-[#F5F2EC]/40">{label}</label>
      {children}
    </div>
  );
}

const inputClass = "bg-white/4 border border-white/10 text-[#F5F2EC] placeholder-white/20 px-4 py-3 text-sm focus:border-[#3A9B5A]/60 focus:bg-white/6 transition-all duration-300 rounded-sm w-full";

export default function BookingForm() {
  const [step, setStep] = useState(0);
  const [direction, setDirection] = useState(1);
  const [form, setForm] = useState<FormData>(INITIAL);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  const selectedDoctor = DOCTORS.find((d) => d.id === form.doctor);

  function goNext() { setDirection(1); setStep((s) => s + 1); }
  function goPrev() { setDirection(-1); setStep((s) => s - 1); }

  function set(field: keyof FormData, value: string) {
    setForm((f) => ({ ...f, [field]: value }));
  }

  async function handleSubmit() {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, specialty: selectedDoctor?.specialty }),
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

  // Get today's date string for min date
  const today = new Date().toISOString().split("T")[0];

  return (
    <section id="booking" className="py-32 px-6 relative">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_70%_60%_at_50%_50%,#051409,transparent)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#3A9B5A]/20 to-transparent" />

      <div className="relative max-w-3xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <p className="text-xs tracking-[0.25em] uppercase text-[#5CBD7A] mb-3">Private Appointments</p>
          <h2
            className="text-4xl md:text-6xl font-light text-[#F5F2EC] mb-4"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Reserve Your
            <br />
            <span className="italic">Consultation</span>
          </h2>
          <p className="text-sm text-[#F5F2EC]/40 font-light">
            Secure your appointment in under 3 minutes
          </p>
        </motion.div>

        {/* Form Card */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="border border-white/8 bg-white/2 backdrop-blur-sm p-8 md:p-10 rounded-sm"
        >
          {success ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="flex flex-col items-center text-center gap-6 py-8"
            >
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
                className="w-20 h-20 rounded-full bg-[#154022] border border-[#3A9B5A]/50 flex items-center justify-center"
              >
                <CheckCircle size={36} className="text-[#5CBD7A]" />
              </motion.div>
              <div>
                <h3 className="text-3xl font-light mb-3" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                  Appointment Confirmed
                </h3>
                <p className="text-sm text-[#F5F2EC]/50 font-light max-w-sm">
                  Your consultation with <strong className="text-[#F5F2EC]">{selectedDoctor?.name}</strong> on{" "}
                  <strong className="text-[#F5F2EC]">{form.date}</strong> at{" "}
                  <strong className="text-[#F5F2EC]">{form.time}</strong> has been received.
                  A confirmation will be sent to {form.email}.
                </p>
              </div>
              <button
                onClick={() => { setForm(INITIAL); setStep(0); setSuccess(false); }}
                className="px-6 py-3 border border-[#3A9B5A]/40 text-[#5CBD7A] text-xs tracking-widest uppercase hover:bg-[#3A9B5A]/10 transition-colors"
              >
                Book Another
              </button>
            </motion.div>
          ) : (
            <>
              <StepDots step={step} />

              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={step}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.3, ease: "easeInOut" }}
                >
                  {/* Step 0 — Select Doctor */}
                  {step === 0 && (
                    <div className="space-y-4">
                      <h3 className="text-xl font-light mb-6 flex items-center gap-2 text-[#F5F2EC]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        <User size={18} className="text-[#5CBD7A]" /> Choose a Physician
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {DOCTORS.map((doc) => (
                          <button
                            key={doc.id}
                            onClick={() => set("doctor", doc.id)}
                            className={`p-4 border text-left transition-all duration-300 rounded-sm ${
                              form.doctor === doc.id
                                ? "border-[#3A9B5A] bg-[#0D2B14]/60"
                                : "border-white/8 hover:border-white/20 bg-white/2"
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#154022] to-[#267540] flex items-center justify-center shrink-0">
                                <span className="text-xs text-[#8ED4A4]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>{doc.avatar}</span>
                              </div>
                              <div className="min-w-0">
                                <p className="text-sm text-[#F5F2EC] leading-snug truncate">{doc.name}</p>
                                <p className="text-[10px] text-[#5CBD7A] tracking-wider">{doc.specialty}</p>
                              </div>
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Step 1 — Date & Time */}
                  {step === 1 && selectedDoctor && (
                    <div className="space-y-6">
                      <h3 className="text-xl font-light mb-6 flex items-center gap-2 text-[#F5F2EC]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        <Calendar size={18} className="text-[#5CBD7A]" /> Select Date & Time
                      </h3>
                      <FieldWrapper label="Preferred Date">
                        <input
                          type="date"
                          min={today}
                          value={form.date}
                          onChange={(e) => { set("date", e.target.value); set("time", ""); }}
                          className={inputClass}
                        />
                      </FieldWrapper>
                      {form.date && (
                        <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                          <FieldWrapper label="Available Time Slots">
                            <div className="grid grid-cols-4 gap-2">
                              {selectedDoctor.slots.map((slot) => (
                                <button
                                  key={slot}
                                  onClick={() => set("time", slot)}
                                  className={`py-2.5 text-xs tracking-wider border transition-all duration-200 rounded-sm ${
                                    form.time === slot
                                      ? "bg-[#267540] border-[#267540] text-white"
                                      : "border-white/10 text-[#F5F2EC]/60 hover:border-white/30"
                                  }`}
                                >
                                  <Clock size={10} className="inline mr-1 mb-0.5" />
                                  {slot}
                                </button>
                              ))}
                            </div>
                          </FieldWrapper>
                        </motion.div>
                      )}
                    </div>
                  )}

                  {/* Step 2 — Patient Details */}
                  {step === 2 && (
                    <div className="space-y-5">
                      <h3 className="text-xl font-light mb-6 flex items-center gap-2 text-[#F5F2EC]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        <FileText size={18} className="text-[#5CBD7A]" /> Your Details
                      </h3>
                      <FieldWrapper label="Full Name">
                        <input type="text" placeholder="Alexandra Morrison" value={form.fullName} onChange={(e) => set("fullName", e.target.value)} className={inputClass} />
                      </FieldWrapper>
                      <FieldWrapper label="Email Address">
                        <input type="email" placeholder="alex@example.com" value={form.email} onChange={(e) => set("email", e.target.value)} className={inputClass} />
                      </FieldWrapper>
                      <FieldWrapper label="Phone Number">
                        <input type="tel" placeholder="+1 (555) 000-0000" value={form.phone} onChange={(e) => set("phone", e.target.value)} className={inputClass} />
                      </FieldWrapper>
                      <FieldWrapper label="Notes for Physician (Optional)">
                        <textarea
                          rows={3}
                          placeholder="Briefly describe your symptoms or concerns..."
                          value={form.notes}
                          onChange={(e) => set("notes", e.target.value)}
                          className={inputClass + " resize-none"}
                        />
                      </FieldWrapper>
                    </div>
                  )}

                  {/* Step 3 — Confirm */}
                  {step === 3 && selectedDoctor && (
                    <div className="space-y-5">
                      <h3 className="text-xl font-light mb-6 flex items-center gap-2 text-[#F5F2EC]" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                        <CheckCircle size={18} className="text-[#5CBD7A]" /> Review & Confirm
                      </h3>
                      <div className="border border-white/8 rounded-sm p-5 space-y-4 bg-white/2">
                        {[
                          { label: "Physician", value: selectedDoctor.name },
                          { label: "Specialty", value: selectedDoctor.specialty },
                          { label: "Date", value: form.date },
                          { label: "Time", value: form.time },
                          { label: "Patient", value: form.fullName },
                          { label: "Email", value: form.email },
                          { label: "Phone", value: form.phone },
                        ].map(({ label, value }) => (
                          <div key={label} className="flex justify-between items-center py-2 border-b border-white/6 last:border-0">
                            <span className="text-[10px] tracking-widest uppercase text-[#F5F2EC]/35">{label}</span>
                            <span className="text-sm text-[#F5F2EC]/80">{value}</span>
                          </div>
                        ))}
                        {form.notes && (
                          <div className="pt-2">
                            <p className="text-[10px] tracking-widest uppercase text-[#F5F2EC]/35 mb-1.5">Notes</p>
                            <p className="text-sm text-[#F5F2EC]/60 font-light">{form.notes}</p>
                          </div>
                        )}
                      </div>
                      {error && (
                        <p className="text-red-400 text-sm">{error}</p>
                      )}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>

              {/* Navigation */}
              <div className="flex justify-between mt-8 pt-6 border-t border-white/6">
                <button
                  onClick={goPrev}
                  disabled={step === 0}
                  className="flex items-center gap-2 px-5 py-3 border border-white/10 text-xs tracking-widest uppercase text-[#F5F2EC]/50 hover:text-[#F5F2EC] hover:border-white/25 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                >
                  <ChevronLeft size={14} /> Back
                </button>

                {step < 3 ? (
                  <button
                    onClick={goNext}
                    disabled={
                      (step === 0 && !form.doctor) ||
                      (step === 1 && (!form.date || !form.time)) ||
                      (step === 2 && (!form.fullName || !form.email || !form.phone))
                    }
                    className="flex items-center gap-2 px-6 py-3 bg-[#267540] text-[#F5F2EC] text-xs tracking-widest uppercase hover:bg-[#3A9B5A] transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                  >
                    Continue <ChevronRight size={14} />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="flex items-center gap-2 px-8 py-3 bg-[#267540] text-[#F5F2EC] text-xs tracking-widest uppercase hover:bg-[#3A9B5A] transition-all disabled:opacity-50"
                  >
                    {loading ? (
                      <>
                        <motion.div
                          animate={{ rotate: 360 }}
                          transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                          className="w-3 h-3 border border-white/40 border-t-white rounded-full"
                        />
                        Processing...
                      </>
                    ) : (
                      <>Confirm Booking <CheckCircle size={14} /></>
                    )}
                  </button>
                )}
              </div>
            </>
          )}
        </motion.div>
      </div>
    </section>
  );
}