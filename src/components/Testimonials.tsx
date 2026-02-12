"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";
import { Quote, Star, ChevronLeft, ChevronRight } from "lucide-react";

const testimonials = [
  { id: 1, name: "Sarah Mitchell", role: "CEO, TechVentures Inc.", image: "SM", content: "Nexus Solutions transformed our entire digital infrastructure. Their team's expertise and dedication resulted in a 150% increase in operational efficiency. Truly exceptional partners.", rating: 5 },
  { id: 2, name: "Michael Chen", role: "CTO, GlobalFinance Corp", image: "MC", content: "Working with Nexus was a game-changer for our fintech platform. They delivered a secure, scalable solution that exceeded all expectations. Their attention to detail is unmatched.", rating: 5 },
  { id: 3, name: "Emily Rodriguez", role: "Director of Innovation, HealthPlus", image: "ER", content: "The healthcare app Nexus developed for us has revolutionized patient care. Their understanding of both technology and our industry needs made all the difference.", rating: 5 },
  { id: 4, name: "David Thompson", role: "Founder, RetailMax", image: "DT", content: "From concept to launch, Nexus guided us through every step. Our e-commerce platform now handles 10x the traffic with zero downtime. Highly recommended!", rating: 5 },
  { id: 5, name: "Lisa Park", role: "VP Engineering, CloudNine", image: "LP", content: "Nexus Solutions doesn't just build software; they build partnerships. Their 24/7 support and proactive approach have been invaluable to our growth.", rating: 5 },
];

export default function Testimonials() {
  const sectionRef = useRef(null);
  const isInView = useInView(sectionRef, { once: true, margin: "-100px" });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => setActiveIndex((prev) => (prev + 1) % testimonials.length);
  const prevSlide = () => setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section id="testimonials" ref={sectionRef} className="relative py-24 sm:py-32 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-b from-background via-indigo-950/10 to-background" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-violet-600/10 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5 }} className="inline-block text-sm font-medium text-indigo-400 uppercase tracking-widest mb-4">Testimonials</motion.span>
          <motion.h2 initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.1 }} className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6">Loved by <span className="gradient-text">Industry Leaders</span></motion.h2>
          <motion.p initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.5, delay: 0.2 }} className="text-lg text-zinc-400">Do not just take our word for it. Here is what our clients have to say about working with us.</motion.p>
        </div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.3 }} className="relative max-w-4xl mx-auto mb-12">
          <div className="relative p-8 md:p-12 rounded-3xl glass-strong">
            <div className="absolute -top-6 left-8">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center shadow-lg"><Quote className="w-6 h-6 text-white" /></div>
            </div>

            <div className="pt-4">
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-amber-400 fill-amber-400" />
                ))}
              </div>

              <blockquote className="text-xl md:text-2xl text-zinc-300 leading-relaxed mb-8">{testimonials[activeIndex].content}</blockquote>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-full bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center text-white font-bold text-lg">{testimonials[activeIndex].image}</div>
                <div>
                  <div className="text-white font-semibold">{testimonials[activeIndex].name}</div>
                  <div className="text-zinc-400 text-sm">{testimonials[activeIndex].role}</div>
                </div>
              </div>
            </div>

            <div className="absolute bottom-8 right-8 flex gap-2">
              <button onClick={prevSlide} className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300" aria-label="Previous testimonial"><ChevronLeft className="w-5 h-5" /></button>
              <button onClick={nextSlide} className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300" aria-label="Next testimonial"><ChevronRight className="w-5 h-5" /></button>
            </div>
          </div>
        </motion.div>

        <div className="flex justify-center gap-2 mb-16">
          {testimonials.map((_, index) => (
            <button key={index} onClick={() => setActiveIndex(index)} className={`w-2 h-2 rounded-full transition-all duration-300 ${index === activeIndex ? "w-8 bg-gradient-to-r from-indigo-500 to-violet-500" : "bg-zinc-600 hover:bg-zinc-500"}`} aria-label={`Go to testimonial ${index + 1}`} />
          ))}
        </div>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={isInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.6, delay: 0.5 }} className="text-center">
          <p className="text-sm text-zinc-500 mb-8">Trusted by leading companies worldwide</p>
          <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16">
            {["TechCorp", "FinanceHub", "HealthPlus", "RetailMax", "CloudNine"].map((company, index) => (
              <motion.div key={company} initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.6 + index * 0.1 }} className="text-2xl font-bold text-zinc-700 hover:text-zinc-500 transition-colors cursor-default">{company}</motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
