"use client";
import { motion } from "framer-motion";

export default function Footer() {
  return (
    <footer className="border-t border-[#7EB9E8]/30 py-16 px-6 bg-[radial-gradient(ellipse_60%_50%_at_50%_100%,#7EB9E8,#3A7EB5)]">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-5">
              <div className="w-7 h-7 rounded-full border border-white/60 flex items-center justify-center">
                <div className="w-2.5 h-2.5 rounded-full bg-white" />
              </div>
              <span className="text-lg font-light tracking-[0.15em] uppercase text-white" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
                Aevum Clinic
              </span>
            </div>
            <p className="text-sm font-light text-white/80 leading-relaxed max-w-xs">
              Private medical excellence for those who demand more — from consultation to cure.
            </p>
          </div>

          {/* Links */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/90 font-medium mb-4">Navigation</p>
            {["Services", "Physicians", "About", "Contact", "Book Appointment"].map((item) => (
              <a key={item} href="#" className="block text-sm font-light text-white/70 hover:text-white transition-colors mb-2">
                {item}
              </a>
            ))}
          </div>

          {/* Contact */}
          <div>
            <p className="text-[10px] tracking-[0.2em] uppercase text-white/90 font-medium mb-4">Contact</p>
            <div className="space-y-2 text-sm font-light text-white/80">
              <p>+1 (800) AEV-CLINIC</p>
              <p>appointments@aevum.com</p>
              <p>One Harley Street<br />London, W1G 9QD</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-white/30 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-xs text-white/60 font-light">
            © {new Date().getFullYear()} Aevum Private Clinic. All rights reserved.
          </p>
          <div className="flex gap-6">
            {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((item) => (
              <a key={item} href="#" className="text-xs text-white/60 hover:text-white transition-colors font-light">
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}