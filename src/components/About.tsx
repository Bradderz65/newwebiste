"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";
import { Target, Lightbulb, Users, Zap, Award, Heart } from "lucide-react";

const values = [
  { icon: Target, title: "Results Driven", description: "We focus on delivering measurable outcomes that impact your bottom line." },
  { icon: Lightbulb, title: "Innovation First", description: "We embrace cutting-edge technologies to keep you ahead of the curve." },
  { icon: Users, title: "Collaborative", description: "We work as an extension of your team, ensuring seamless integration." },
  { icon: Zap, title: "Agile and Fast", description: "We move quickly without compromising quality or attention to detail." },
];

const milestones = [
  { year: "2015", event: "Nexus Solutions Founded" },
  { year: "2017", event: "First Fortune 500 Client" },
  { year: "2019", event: "International Expansion" },
  { year: "2021", event: "100+ Team Members" },
  { year: "2023", event: "Award-Winning Projects" },
  { year: "2025", event: "Industry Leader Status" },
];

export default function About() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-indigo-950/10 to-background" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-violet-600/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <motion.span initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="inline-block text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4">About Us</motion.span>
            <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Building the Future, <span className="gradient-text">One Solution</span> at a Time</motion.h2>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg text-zinc-400 mb-8 leading-relaxed">Founded in 2015, Nexus Solutions has grown from a small startup to a leading digital transformation partner for businesses worldwide. Our team of passionate experts combines technical excellence with strategic thinking to deliver solutions that make a real difference.</motion.p>
            <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.3 }} className="text-zinc-400 mb-10 leading-relaxed">We believe in the power of technology to transform businesses and improve lives. Every project we undertake is an opportunity to push boundaries, challenge conventions, and create something extraordinary.</motion.p>

            <div className="grid grid-cols-2 gap-6">
              {values.map((value, index) => (
                <motion.div key={value.title} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }} className="group">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-10 h-10 rounded-lg bg-indigo-500/10 flex items-center justify-center group-hover:bg-indigo-500/20 transition-colors">
                      <value.icon className="w-5 h-5 text-indigo-400" />
                    </div>
                    <div>
                      <h4 className="text-white font-semibold mb-1">{value.title}</h4>
                      <p className="text-sm text-zinc-500">{value.description}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div className="relative">
            <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={isInView ? { opacity: 1, scale: 1 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className="relative rounded-2xl overflow-hidden">
                <div className="aspect-[4/5] bg-gradient-to-br from-indigo-600/20 to-violet-600/20 rounded-2xl glass p-2">
                  <div className="w-full h-full rounded-xl bg-gradient-to-br from-indigo-900/50 to-violet-900/50 flex items-center justify-center relative overflow-hidden">
                    <div className="absolute inset-0">
                      <div className="absolute top-1/4 left-1/4 w-32 h-32 bg-indigo-500/30 rounded-full blur-2xl" />
                      <div className="absolute bottom-1/4 right-1/4 w-40 h-40 bg-violet-500/30 rounded-full blur-2xl" />
                    </div>
                    <div className="relative z-10 text-center p-8">
                      <div className="inline-flex items-center justify-center w-20 h-20 rounded-2xl bg-gradient-to-br from-indigo-500 to-violet-600 mb-6 shadow-2xl">
                        <Award className="w-10 h-10 text-white" />
                      </div>
                      <h3 className="text-2xl font-bold text-white mb-2">Excellence</h3>
                      <p className="text-zinc-400">Award-winning solutions recognized globally</p>
                    </div>
                  </div>
                </div>
              </div>

              <motion.div animate={{ y: [0, -10, 0] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }} className="absolute -bottom-6 -left-6 glass-strong rounded-xl p-4 shadow-2xl">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-teal-500 flex items-center justify-center">
                    <Heart className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <div className="text-white font-semibold">98% Happy Clients</div>
                    <div className="text-sm text-zinc-500">Customer satisfaction rate</div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          </div>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.6 }} className="mt-24">
          <h3 className="text-2xl font-bold text-white text-center mb-12">Our Journey</h3>
          <div className="relative">
            <div className="absolute top-1/2 left-0 right-0 h-px bg-gradient-to-r from-transparent via-zinc-700 to-transparent hidden lg:block" />
            <div className="grid grid-cols-2 lg:grid-cols-6 gap-6">
              {milestones.map((milestone, index) => (
                <motion.div key={milestone.year} initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }} className="relative text-center">
                  <div className="inline-flex flex-col items-center">
                    <div className="w-3 h-3 rounded-full bg-gradient-to-r from-indigo-500 to-violet-500 mb-3 ring-4 ring-background hidden lg:block" />
                    <div className="text-2xl font-bold gradient-text mb-1">{milestone.year}</div>
                    <div className="text-sm text-zinc-400">{milestone.event}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
