"use client";

import { motion } from "framer-motion";
import { Lightbulb, Code2, TrendingUp, Shield, ArrowRight } from "lucide-react";

const services = [
  {
    id: "strategy",
    icon: Lightbulb,
    title: "Digital Strategy",
    description:
      "We craft comprehensive digital roadmaps that align technology initiatives with your business objectives, ensuring sustainable growth and competitive advantage.",
    features: ["Market Analysis", "Competitive Research", "Digital Roadmapping"],
  },
  {
    id: "development",
    icon: Code2,
    title: "Custom Development",
    description:
      "From web applications to enterprise software, we build scalable, secure solutions using cutting-edge technologies tailored to your unique requirements.",
    features: ["Web Applications", "Mobile Solutions", "API Development"],
  },
  {
    id: "growth",
    icon: TrendingUp,
    title: "Growth Marketing",
    description:
      "Data-driven marketing strategies that drive qualified traffic, increase conversions, and maximize your return on investment across all channels.",
    features: ["SEO Optimization", "Content Strategy", "Analytics & Reporting"],
  },
  {
    id: "security",
    icon: Shield,
    title: "Cybersecurity",
    description:
      "Protect your digital assets with our comprehensive security assessments, implementation of best practices, and ongoing monitoring services.",
    features: ["Security Audits", "Compliance Consulting", "Threat Monitoring"],
  },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
    },
  },
};

export default function Services() {
  return (
    <section id="services" className="py-24 lg:py-32 relative">
      {/* Background decoration */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[400px] bg-[#6366f1]/5 rounded-full blur-[100px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16 lg:mb-20"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-[#6366f1]/10 text-[#6366f1] mb-4"
          >
            What We Do
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 font-display">
            Solutions for{" "}
            <span className="gradient-text">Modern Business</span>
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-[#a1a1aa]">
            We offer a comprehensive suite of services designed to help your
            business thrive in the digital age.
          </p>
        </motion.div>

        {/* Services Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid md:grid-cols-2 gap-6 lg:gap-8"
        >
          {services.map((service) => (
            <motion.div
              key={service.id}
              variants={itemVariants}
              className="group relative p-8 rounded-2xl glass hover:glass-strong transition-all duration-300 hover:-translate-y-1"
            >
              {/* Icon */}
              <div className="relative w-14 h-14 mb-6 rounded-xl bg-gradient-to-br from-[#6366f1]/20 to-[#8b5cf6]/20 flex items-center justify-center group-hover:from-[#6366f1]/30 group-hover:to-[#8b5cf6]/30 transition-all">
                <service.icon className="w-7 h-7 text-[#6366f1]" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold mb-3 font-display">
                {service.title}
              </h3>
              <p className="text-[#a1a1aa] mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Features */}
              <ul className="space-y-2 mb-6">
                {service.features.map((feature) => (
                  <li
                    key={feature}
                    className="flex items-center gap-2 text-sm text-[#a1a1aa]"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-[#6366f1]" />
                    {feature}
                  </li>
                ))}
              </ul>

              {/* Learn More Link */}
              <a
                href="#contact"
                className="inline-flex items-center gap-2 text-sm font-medium text-[#6366f1] hover:text-[#8b5cf6] transition-colors group/link"
              >
                Learn more
                <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
              </a>

              {/* Hover glow effect */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#6366f1]/5 to-[#8b5cf6]/5 opacity-0 group-hover:opacity-100 transition-opacity -z-10" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
