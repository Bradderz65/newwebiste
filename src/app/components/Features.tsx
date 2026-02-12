"use client";

import { motion } from "framer-motion";
import { Rocket, Clock, Headphones, BarChart3, Lock, Layers, RefreshCw, Globe } from "lucide-react";

const features = [
  { icon: Rocket, title: "Rapid Deployment", description: "Get to market faster with our streamlined development process and agile methodologies." },
  { icon: Clock, title: "24/7 Support", description: "Round-the-clock support ensures your business operations never skip a beat." },
  { icon: Headphones, title: "Dedicated Teams", description: "Work with specialized teams who understand your industry and business needs." },
  { icon: BarChart3, title: "Data-Driven", description: "Make informed decisions with comprehensive analytics and actionable insights." },
  { icon: Lock, title: "Enterprise Security", description: "Bank-grade security protocols protect your data and maintain compliance." },
  { icon: Layers, title: "Scalable Architecture", description: "Solutions that grow with your business, from startup to enterprise." },
  { icon: RefreshCw, title: "Continuous Updates", description: "Stay ahead with regular feature updates and technology improvements." },
  { icon: Globe, title: "Global Reach", description: "Deploy worldwide with multi-region infrastructure and localization support." },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 20, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 relative">
      <div className="absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-primary/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <motion.span
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-block px-4 py-1.5 rounded-full text-sm font-medium bg-primary/10 text-primary mb-4"
          >
            Why Choose Us
          </motion.span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 font-[family-name:var(--font-playfair)]">
            Built for{" "}
            <span className="gradient-text">Performance</span> & Scale
          </h2>
          <p className="max-w-2xl mx-auto text-lg text-muted-foreground">
            Our platform combines cutting-edge technology with proven
            methodologies to deliver exceptional results.
          </p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={itemVariants}
              className="group p-6 rounded-2xl glass hover:glass-strong transition-all duration-300 hover:-translate-y-1"
            >
              <div className="relative w-12 h-12 mb-4 rounded-xl bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center group-hover:from-primary/20 group-hover:to-accent/20 transition-all">
                <feature.icon className="w-6 h-6 text-primary group-hover:scale-110 transition-transform" />
              </div>
              <h3 className="text-lg font-semibold mb-2 font-[family-name:var(--font-playfair)]">
                {feature.title}
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                {feature.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <p className="text-muted-foreground mb-4">Ready to experience the difference?</p>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-primary to-accent text-white font-medium hover:opacity-90 transition-opacity glow-sm"
          >
            Start Your Project
          </a>
        </motion.div>
      </div>
    </section>
  );
}
