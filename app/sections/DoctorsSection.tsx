"use client";
import { motion } from "framer-motion";
import { DOCTORS } from "../data";
import { useState } from "react";
import { SPECIALTIES } from "../data";

export default function DoctorsSection() {
  const [activeFilter, setActiveFilter] = useState("All");
  const filters = ["All", ...SPECIALTIES];

  const filtered = activeFilter === "All"
    ? DOCTORS
    : DOCTORS.filter((d) => d.specialty === activeFilter);

  return (
    <section id="doctors" className="py-32 px-6 relative">
      {/* Background - bright blue gradient - NO BLACK */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#7EB9E8,#3A7EB5)]" />
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-[#7EB9E8] to-transparent" />

      <div className="relative max-w-7xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 flex flex-col md:flex-row md:items-end justify-between gap-6"
        >
          <div>
            <p className="text-xs tracking-[0.25em] uppercase text-[#4F9CD9] mb-3">Our Specialists</p>
            <h2
              className="text-4xl md:text-6xl font-light text-white leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Distinguished
              <br />
              <span className="italic text-[#2C6B9E]">Physicians</span>
            </h2>
          </div>
          <p className="max-w-xs text-sm font-light text-[#1A2634]/70 leading-relaxed">
            Every specialist is hand-selected for their clinical excellence and patient-centred ethos.
          </p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 mb-12"
        >
          {filters.map((f) => (
            <button
              key={f}
              onClick={() => setActiveFilter(f)}
              className={`px-5 py-2 text-xs tracking-widest uppercase border transition-all duration-300 rounded-sm ${
                activeFilter === f
                  ? "bg-[#4F9CD9] border-[#4F9CD9] text-white"
                  : "border-[#4F9CD9]/30 text-[#1A2634]/60 hover:border-[#7EB9E8] hover:text-[#1A2634]"
              }`}
            >
              {f}
            </button>
          ))}
        </motion.div>

        {/* Doctors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((doctor, i) => (
            <motion.div
              key={doctor.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              whileHover={{ y: -4 }}
              className="group relative p-6 bg-white border border-[#7EB9E8]/30 hover:border-[#4F9CD9] hover:shadow-xl hover:shadow-[#7EB9E8]/20 transition-all duration-500 cursor-pointer rounded-sm"
            >
              {/* Hover glow - bright blue */}
              <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-gradient-to-br from-[#E6F0FA] to-transparent rounded-sm pointer-events-none" />

              <div className="flex items-start gap-4 mb-5">
                {/* Avatar - bright blue gradient */}
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-[#7EB9E8] to-[#4F9CD9] flex items-center justify-center shrink-0 border border-white shadow-lg">
                  <span
                    className="text-lg font-light text-white"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {doctor.avatar}
                  </span>
                </div>
                <div>
                  <h3
                    className="text-lg font-light text-[#1A2634] leading-snug"
                    style={{ fontFamily: "'Cormorant Garamond', serif" }}
                  >
                    {doctor.name}
                  </h3>
                  <p className="text-xs text-[#2C6B9E] tracking-wider mt-0.5 font-medium">{doctor.title}</p>
                </div>
              </div>

              <p className="text-sm font-light text-[#1A2634]/70 leading-relaxed mb-5">{doctor.bio}</p>

              <div className="flex items-center justify-between pt-4 border-t border-[#7EB9E8]/30">
                <div className="flex gap-4">
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-[#2C6B9E]/60">Specialty</p>
                    <p className="text-xs text-[#1A2634] font-medium mt-0.5">{doctor.specialty}</p>
                  </div>
                  <div>
                    <p className="text-[10px] tracking-widest uppercase text-[#2C6B9E]/60">Experience</p>
                    <p className="text-xs text-[#1A2634] font-medium mt-0.5">{doctor.experience}</p>
                  </div>
                </div>
                <a
                  href="#booking"
                  className="text-[10px] tracking-widest uppercase text-white bg-[#4F9CD9] border border-[#4F9CD9] px-3 py-1.5 hover:bg-[#7EB9E8] transition-colors rounded-sm shadow-md"
                >
                  Book
                </a>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}