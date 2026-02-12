"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Code2, LineChart, Shield, Cloud, Smartphone, Palette } from "lucide-react";

const services = [
  { icon: Code2, title: "Custom Development", description: "Bespoke software solutions tailored to your unique business requirements.", features: ["Web Applications", "API Development", "System Integration"], gradient: "from-blue-500 to-cyan-500" },
  { icon: LineChart, title: "Data Analytics", description: "Transform raw data into actionable insights that drive business growth.", features: ["Business Intelligence", "Predictive Analytics", "Data Visualization"], gradient: "from-violet-500 to-purple-500" },
  { icon: Shield, title: "Cybersecurity", description: "Protect your digital assets with comprehensive security solutions.", features: ["Security Audits", "Compliance", "Threat Monitoring"], gradient: "from-emerald-500 to-teal-500" },
  { icon: Cloud, title: "Cloud Solutions", description: "Seamless cloud migration and management services.", features: ["Cloud Migration", "DevOps", "Infrastructure"], gradient: "from-orange-500 to-amber-500" },
  { icon: Smartphone, title: "Mobile Development", description: "Native and cross-platform mobile applications.", features: ["iOS and Android", "React Native", "Flutter"], gradient: "from-pink-500 to-rose-500" },
  { icon: Palette, title: "UI/UX Design", description: "Human-centered design solutions for engaging experiences.", features: ["User Research", "Prototyping", "Design Systems"], gradient: "from-indigo-500 to-blue-500" },
];

export default function Services() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="services" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-indigo-600/10 rounded-full blur-[150px]" />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="inline-block text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4">What We Do</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Services We <span className="gradient-text">Provide</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg text-zinc-400">Comprehensive digital solutions designed to accelerate your business growth.</motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div key={service.title} initial={{ opacity: 0, y: 50 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }} className="group relative">
              <div className="relative h-full p-8 rounded-2xl glass border border-white/5 hover:border-white/10 transition-all duration-500 hover:-translate-y-2">
                <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-5 rounded-2xl transition-opacity duration-500`} />
                <div className="relative mb-6">
                  <div className={`inline-flex items-center justify-center w-14 h-14 rounded-xl bg-gradient-to-br ${service.gradient} shadow-lg`}>
                    <service.icon className="w-7 h-7 text-white" />
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3 group-hover:text-indigo-300 transition-colors">{service.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed mb-6">{service.description}</p>
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-zinc-500">
                      <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${service.gradient}`} />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
