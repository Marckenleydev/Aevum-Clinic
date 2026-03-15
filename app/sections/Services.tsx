"use client";
import { motion } from "framer-motion";
import { SERVICES } from "../data";

export default function Services() {
  return (
    <section className="py-32 px-6 relative">
      {/* Bright blue gradient - much lighter! */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_0%_50%,#7EB9E8,#3A7EB5)]" />

      <div className="relative max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          {/* Left */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <p className="text-xs tracking-[0.25em] uppercase text-[#4F9CD9] mb-4">What We Offer</p>
            <h2
              className="text-4xl md:text-6xl font-light text-[#F0F5FA] leading-tight mb-6"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Clinical
              <br />
              Excellence
              <br />
              <span className="italic text-[#7EB9E8]">Redefined</span>
            </h2>
            <p className="text-base font-light text-[#F0F5FA]/70 leading-relaxed max-w-sm">
              Every service blends world-class clinical standards with the discretion 
              and comfort you deserve.
            </p>

            {/* Decorative element - bright blue gradient */}
            <div className="mt-10 flex items-center gap-4">
              <div className="h-px flex-1 max-w-xs bg-gradient-to-r from-[#7EB9E8] via-[#4F9CD9] to-transparent" />
              <span className="text-[#7EB9E8] text-2xl">✦</span>
            </div>
          </motion.div>

          {/* Right — Services grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {SERVICES.map((svc, i) => (
              <motion.div
                key={svc.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-30px" }}
                transition={{ duration: 0.6, delay: i * 0.12 }}
                whileHover={{ scale: 1.02 }}
                className="p-6 border border-[#7EB9E8]/30 bg-gradient-to-br from-[#E6F0FA]/40 to-[#C2D9F0]/40 hover:border-[#4F9CD9] hover:bg-gradient-to-br hover:from-[#7EB9E8]/20 hover:to-[#4F9CD9]/20 transition-all duration-400 rounded-sm group backdrop-blur-sm"
              >
                <span className="text-3xl text-[#4F9CD9] block mb-4 group-hover:text-[#2C6B9E] transition-colors">{svc.icon}</span>
                <h3 className="text-base font-light text-[#1A2634] mb-2">{svc.title}</h3>
                <p className="text-sm text-[#1A2634]/60 font-light leading-relaxed">{svc.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}