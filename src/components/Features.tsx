"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Rocket, Clock, Globe, Headphones, CheckCircle2, BarChart3 } from "lucide-react";

const features = [
  { icon: Rocket, title: "Rapid Deployment", description: "Launch your projects faster with our streamlined development process.", stat: "40% Faster" },
  { icon: Clock, title: "24/7 Support", description: "Round-the-clock expert support ensuring your business never misses a beat.", stat: "Always On" },
  { icon: Globe, title: "Global Reach", description: "Deploy solutions across multiple regions with our distributed infrastructure.", stat: "50+ Countries" },
  { icon: Headphones, title: "Dedicated Team", description: "Get a dedicated team of experts committed to your business goals.", stat: "100% Focused" },
  { icon: CheckCircle2, title: "Quality Assurance", description: "Rigorous testing protocols ensure flawless performance.", stat: "Zero Defects" },
  { icon: BarChart3, title: "Data-Driven", description: "Make informed decisions with comprehensive analytics.", stat: "Real-time" },
];

export default function Features() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="features" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0"><div className="absolute top-1/2 right-0 w-[600px] h-[600px] bg-indigo-600/10 rounded-full blur-[150px] -translate-y-1/2" /></div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="inline-block text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4">Why Choose Us</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Features That <span className="gradient-text">Set Us Apart</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg text-zinc-400">Experience the difference with our commitment to excellence, innovation, and customer success.</motion.p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <motion.div key={feature.title} initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }} className="group relative">
              <div className="relative h-full p-8 rounded-2xl glass hover:bg-white/[0.05] transition-all duration-500">
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-bl from-indigo-500/10 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="flex items-start gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-indigo-500/20 to-violet-500/20 flex items-center justify-center group-hover:from-indigo-500/30 group-hover:to-violet-500/30 transition-all duration-300">
                      <feature.icon className="w-7 h-7 text-indigo-400 group-hover:text-indigo-300 transition-colors" />
                    </div>
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-lg font-bold text-white group-hover:text-indigo-300 transition-colors">{feature.title}</h3>
                      <span className="text-xs font-semibold text-emerald-400 bg-emerald-500/10 px-2 py-1 rounded-full">{feature.stat}</span>
                    </div>
                    <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.9 }} className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-8 rounded-2xl glass-strong">
            <div className="text-left">
              <h4 className="text-xl font-bold text-white mb-1">Ready to experience the difference?</h4>
              <p className="text-zinc-400">Let us discuss how we can help transform your business.</p>
            </div>
            <a href="#contact" className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-violet-600 text-white font-semibold rounded-full hover:shadow-lg hover:shadow-indigo-500/25 transition-all duration-300 whitespace-nowrap">
              Get in Touch
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
