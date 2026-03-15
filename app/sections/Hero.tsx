"use client";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { STATS } from "../data";
import Image from "next/image";

export default function Hero() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative min-h-screen flex flex-col overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0">
        <Image
          src="https://images.unsplash.com/photo-1581056771107-24ca5f033842?q=80&w=2070&auto=format&fit=crop"
          alt="Medical professional background"
          fill
          className="object-cover"
          priority
          quality={100}
        />
        {/* Bright blue gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#0A1A2E]/80 via-[#2C6B9E]/70 to-[#3A7EB5]/80" />
        
        {/* Premium vignette effect - light blue radial */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_100%_80%_at_50%_30%,transparent_0%,#1A4972_130%)] mix-blend-overlay" />
        
        {/* Light leak effect - bright blue */}
        <motion.div
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#7EB9E8]/30 rounded-full blur-[120px]"
        />
        {/* Additional blue ambient light - lighter */}
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#C2D9F0]/40 rounded-full blur-[150px]"
        />
      </div>

      {/* Subtle medical pattern overlay - light blue */}
      <div 
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M30 5 L30 55 M5 30 L55 30' stroke='%237EB9E8' stroke-width='0.5' stroke-opacity='0.3' fill='none' stroke-dasharray='4 4'/%3E%3C/svg%3E")`,
          backgroundSize: "60px 60px",
        }}
      />

      {/* Main Content */}
      <motion.div
        style={{ y, opacity }}
        className="relative flex-1 flex flex-col items-center justify-center text-center px-6 pt-32 pb-20 max-w-6xl mx-auto w-full z-10"
      >
        {/* Premium Badge - brighter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.25, 0.46, 0.45, 0.94] }}
          className="mb-8"
        >
          <div className="inline-flex items-center gap-4 px-6 py-2.5 backdrop-blur-sm bg-[#E6F0FA]/20 border border-[#7EB9E8]/40 rounded-full">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#7EB9E8] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-[#7EB9E8]"></span>
            </span>
            <span className="text-white text-xs tracking-[0.25em] uppercase font-light">
              Elite Medical Concierge
            </span>
            <span className="w-px h-4 bg-[#7EB9E8]/40"></span>
            <span className="text-[#7EB9E8] text-xs tracking-wider">Since 2022</span>
          </div>
        </motion.div>

        {/* Main Headline with Enhanced Typography */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-4"
        >
          <h1 
            className="text-5xl md:text-7xl lg:text-8xl font-light leading-[1.05] tracking-tight text-white"
            style={{ fontFamily: "'Cormorant Garamond', serif" }}
          >
            Where <span className="italic text-[#61adec]">Exceptional</span>
            <br />
            Care Meets Compassion
          </h1>
          
          {/* Elegant divider - bright blue gradient */}
          <div className="flex items-center justify-center gap-3 pt-4">
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#7EB9E8] to-transparent" />
            <span className="text-[#7EB9E8] text-xs tracking-[0.3em] uppercase">✦</span>
            <div className="w-12 h-px bg-gradient-to-r from-transparent via-[#7EB9E8] to-transparent" />
          </div>
        </motion.div>

        {/* Subhead with Elegant Styling */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.35 }}
          className="max-w-2xl text-base md:text-lg font-light text-[#F0F5FA]/80 leading-relaxed mb-12 mt-6"
        >
          Experience the pinnacle of personalized healthcare. Connect with 
          <span className="text-[#F0F5FA] mx-1.5 font-normal">world-renowned specialists</span>
          in complete privacy, with seamless coordination and uncompromising attention to detail.
        </motion.p>

        {/* CTA Buttons with Premium Effects - brighter */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.5 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <a
            href="#booking"
            className="group relative px-10 py-4 bg-gradient-to-r from-[#2C6B9E] to-[#4F9CD9] text-[#F0F5FA] text-sm tracking-[0.2em] uppercase overflow-hidden transition-all duration-500 hover:from-[#3A7EB5] hover:to-[#7EB9E8] hover:shadow-2xl hover:shadow-[#4F9CD9]/40"
          >
            <span className="relative z-10 flex items-center gap-3">
              Begin Your Journey
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
              </svg>
            </span>
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/30 to-white/0 translate-x-[-200%] group-hover:translate-x-[200%] transition-transform duration-1000" />
          </a>
          <a
            href="#doctors"
            className="group px-10 py-4 border border-[#7EB9E8]/50 text-[#F0F5FA] text-sm tracking-[0.2em] uppercase hover:border-[#7EB9E8] hover:text-[#F0F5FA] transition-all duration-300 backdrop-blur-sm bg-[#E6F0FA]/10"
          >
            <span className="flex items-center gap-3">
              Meet Our Physicians
              <svg className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-all -translate-x-2 group-hover:translate-x-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            </span>
          </a>
        </motion.div>

        {/* Trust Indicators - brighter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex items-center gap-8 mt-16"
        >
          <div className="flex -space-x-3">
            {[1,2,3,4].map((i) => (
              <div key={i} className="w-10 h-10 rounded-full border-2 border-[#7EB9E8]/40 bg-gradient-to-br from-[#4F9CD9]/30 to-[#7EB9E8]/30 backdrop-blur-sm flex items-center justify-center">
                <span className="text-[#F0F5FA] text-xs font-light">MD</span>
              </div>
            ))}
          </div>
          <div className="h-8 w-px bg-gradient-to-b from-transparent via-[#7EB9E8]/60 to-transparent" />
          <div className="text-left">
            <div className="text-[#F0F5FA] text-sm font-light">Join <span className="text-[#7EB9E8] font-normal">5,000+</span></div>
            <div className="text-[#F0F5FA]/60 text-xs tracking-wider">discerning patients</div>
          </div>
        </motion.div>
      </motion.div>

      {/* Stats Bar with Glass Effect - brighter blue gradient */}
      <motion.div
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.9, delay: 0.8 }}
        className="relative border-t border-[#7EB9E8]/30 backdrop-blur-md bg-gradient-to-r from-[#0A1A2E]/50 via-[#2C6B9E]/50 to-[#3A7EB5]/50 z-10"
      >
        <div className="max-w-6xl mx-auto px-6 py-8 grid grid-cols-2 md:grid-cols-4 gap-8">
          {STATS.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.9 + i * 0.1 }}
              className="flex flex-col items-center gap-2 text-center group"
            >
              <span
                className="text-3xl md:text-4xl font-light text-[#7EB9E8] group-hover:text-[#F0F5FA] transition-colors duration-300"
                style={{ fontFamily: "'Cormorant Garamond', serif" }}
              >
                {stat.value}
              </span>
              <span className="text-xs tracking-widest uppercase text-[#F0F5FA]/60 font-light group-hover:text-[#F0F5FA]/90 transition-colors">
                {stat.label}
              </span>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Refined Scroll Indicator - brighter blue */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4 }}
        className="absolute bottom-24 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 z-10"
      >
        <span className="text-[8px] tracking-[0.3em] uppercase text-[#F0F5FA]/40">Discover More</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
          className="w-5 h-9 rounded-full border border-[#7EB9E8]/40 flex items-start justify-center p-2 bg-[#E6F0FA]/10 backdrop-blur-sm"
        >
          <motion.div
            animate={{ height: ["20%", "60%", "20%"] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
            className="w-0.5 bg-gradient-to-b from-[#7EB9E8] to-[#4F9CD9] rounded-full"
          />
        </motion.div>
      </motion.div>
    </section>
  );
}