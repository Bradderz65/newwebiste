"use client";

import { motion } from "framer-motion";
import { Target, Users, Zap, Award } from "lucide-react";
import { cn } from "@/lib/utils";

const values = [
  {
    icon: Target,
    title: "Mission-Driven",
    description: "Every project aligns with your core business objectives",
  },
  {
    icon: Users,
    title: "Client-Focused",
    description: "Your success is our measure of achievement",
  },
  {
    icon: Zap,
    title: "Innovation First",
    description: "Cutting-edge solutions for modern challenges",
  },
  {
    icon: Award,
    title: "Excellence Always",
    description: "Uncompromising quality in everything we deliver",
  },
];

export default function About() {
  return (
    <section id="about" className="py-24 lg:py-32 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-0 translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#8b5cf6]/10 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#8b5cf6]/10 text-[#8b5cf6] mb-4"
            >
              About Us
            </motion.span>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 font-display">
              Pioneering{" "}
              <span className="gradient-text">Digital Innovation</span>
              <br />
              Since 2009
            </h2>

            <div className="space-y-4 text-[#a1a1aa] leading-relaxed">
              <p>
                Nexus Solutions was founded with a singular vision: to bridge the
                gap between complex technology and business growth. What started
                as a small team of passionate innovators has evolved into a
                global force driving digital transformation for enterprises
                worldwide.
              </p>
              <p>
                We believe that technology should serve humanity, not the other
                way around. Our approach combines technical excellence with deep
                business understanding, ensuring every solution we deliver drives
                real, measurable outcomes.
              </p>
              <p>
                Today, we&apos;re proud to partner with Fortune 500 companies,
                ambitious startups, and everything in between—helping them
                navigate the ever-changing digital landscape with confidence and
                clarity.
              </p>
            </div>

            {/* CTA */}
            <motion.a
              href="#contact"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="inline-flex items-center gap-2 mt-8 px-6 py-3 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-colors"
            >
              Work With Us
            </motion.a>
          </motion.div>

          {/* Right Content - Values Grid */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.7 }}
            className="grid sm:grid-cols-2 gap-4"
          >
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 + 0.2 }}
                className={cn(
                  "p-6 rounded-2xl glass group hover:glass-strong transition-all duration-300",
                  index === 0 && "sm:translate-y-8",
                  index === 2 && "sm:-translate-y-4"
                )}
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 flex items-center justify-center mb-4 group-hover:from-[#6366f1]/30 group-hover:to-[#8b5cf6]/30 transition-all">
                  <value.icon className="w-6 h-6 text-[#6366f1]" />
                </div>
                <h3 className="text-lg font-semibold mb-2 font-display">
                  {value.title}
                </h3>
                <p className="text-sm text-[#a1a1aa]">{value.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
