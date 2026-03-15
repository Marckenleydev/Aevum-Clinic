"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Physicians", href: "/physicians" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { scrollY } = useScroll();
  const bgOpacity = useTransform(scrollY, [0, 60], [1, 1]);

  return (
    <>
      <motion.nav className="fixed top-0 left-0 right-0 z-50">
        <motion.div
          style={{ opacity: bgOpacity }}
          className="absolute inset-0 bg-white/80 backdrop-blur-2xl border-b border-[#7EB9E8]/30"
        />
        <div className="relative max-w-7xl mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 group">
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 rounded-full border border-[#4F9CD9] group-hover:border-[#7EB9E8] transition-colors duration-500" />
              <div className="absolute inset-[5px] rounded-full bg-[#2C6B9E] group-hover:scale-110 transition-transform duration-500" />
              <span className="relative text-white text-xs font-bold">A</span>
            </div>
            <span
              className="text-[17px] font-light tracking-[0.18em] uppercase text-[#1A2634]"
              style={{ fontFamily: "'Cormorant Garamond', serif" }}
            >
              Aevum Clinic
            </span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            {NAV_LINKS.map((link) => {
              const active = pathname === link.href;
              return (
                <Link key={link.href} href={link.href} className="relative group py-2">
                  <span className={`text-[11px] tracking-[0.22em] uppercase font-light transition-colors duration-300 ${active ? "text-forest-500" : "text-charcoal group-hover:text-charcoal"}`}>
                    {link.label}
                  </span>
                  {active && <div className="absolute bottom-0 left-0 right-0 h-px bg-forest-300" />}
                </Link>
              );
            })}
          </div>

          <div className="hidden md:block">
            <Link
              href="/booking"
              className="group flex items-center gap-2.5 px-5 py-2.5 bg-[#4F9CD9] text-white text-[10px] tracking-[0.22em] uppercase hover:bg-[#7EB9E8] transition-all duration-400 rounded-[2px] shadow-md"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-white" />
              Book Appointment
            </Link>
          </div>

          <button className="md:hidden flex flex-col gap-1.25 p-1" onClick={() => setMenuOpen(!menuOpen)}>
            <span className={`block h-px w-5.5 bg-charcoal transition-all ${menuOpen ? "rotate-45 translate-y-1.75" : ""}`} />
            <span className={`block h-px w-4 bg-charcoal transition-all ${menuOpen ? "opacity-0" : ""}`} />
            <span className={`block h-px w-5.5 bg-charcoal transition-all ${menuOpen ? "-rotate-45 -translate-y-1.75" : ""}`} />
          </button>
        </div>
      </motion.nav>

      <motion.div
        initial={false}
        animate={menuOpen ? { opacity: 1, pointerEvents: "auto" } : { opacity: 0, pointerEvents: "none" }}
        className="fixed inset-0 z-40 bg-white/95 backdrop-blur-2xl flex flex-col items-center justify-center gap-2"
      >
        {NAV_LINKS.map((link, i) => (
          <motion.div key={link.href} initial={{ opacity: 0, y: 20 }} animate={menuOpen ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }} transition={{ delay: i * 0.07 }}>
            <Link href={link.href} onClick={() => setMenuOpen(false)} className="block py-4 text-4xl font-light tracking-[0.1em] text-[#1A2634]/70 hover:text-[#2C6B9E] transition-colors" style={{ fontFamily: "'Cormorant Garamond', serif" }}>
              {link.label}
            </Link>
          </motion.div>
        ))}
        <motion.div initial={{ opacity: 0 }} animate={menuOpen ? { opacity: 1 } : { opacity: 0 }} transition={{ delay: 0.28 }} className="mt-8">
          <Link href="/booking" onClick={() => setMenuOpen(false)} className="inline-block px-10 py-4 bg-[#4F9CD9] text-white text-sm tracking-widest uppercase rounded-sm shadow-md hover:bg-[#7EB9E8]">Book Now</Link>
        </motion.div>
      </motion.div>
    </>
  );
}