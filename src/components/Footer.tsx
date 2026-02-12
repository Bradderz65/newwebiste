"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Linkedin, Twitter, Github, Instagram, ArrowUp } from "lucide-react";

const footerLinks = {
  services: [
    { name: "Custom Development", href: "#services" },
    { name: "Data Analytics", href: "#services" },
    { name: "Cybersecurity", href: "#services" },
    { name: "Cloud Solutions", href: "#services" },
    { name: "Mobile Apps", href: "#services" },
  ],
  company: [
    { name: "About Us", href: "#about" },
    { name: "Our Team", href: "#about" },
    { name: "Careers", href: "#" },
    { name: "News", href: "#" },
    { name: "Contact", href: "#contact" },
  ],
  resources: [
    { name: "Blog", href: "#" },
    { name: "Case Studies", href: "#" },
    { name: "Documentation", href: "#" },
    { name: "Help Center", href: "#" },
    { name: "Privacy Policy", href: "#" },
  ],
};

const socialLinks = [
  { icon: Linkedin, href: "#", label: "LinkedIn" },
  { icon: Twitter, href: "#", label: "Twitter" },
  { icon: Github, href: "#", label: "GitHub" },
  { icon: Instagram, href: "#", label: "Instagram" },
];

export default function Footer() {
  const scrollToTop = () => window.scrollTo({ top: 0, behavior: "smooth" });

  return (
    <footer className="relative pt-20 pb-8 overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 lg:gap-12 pb-12 border-b border-white/10">
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link href="#home" className="flex items-center gap-2 mb-6">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" className="w-6 h-6 text-white"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <span className="text-xl font-bold text-white">Nexus</span>
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">Transforming businesses through innovative technology solutions since 2015.</p>
            <div className="flex gap-3">
              {socialLinks.map((social) => (
                <a key={social.label} href={social.href} aria-label={social.label} className="w-9 h-9 rounded-lg bg-white/5 flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300"><social.icon className="w-4 h-4" /></a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Services</h4>
            <ul className="space-y-3">
              {footerLinks.services.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors duration-200">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Company</h4>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors duration-200">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-3">
              {footerLinks.resources.map((link) => (
                <li key={link.name}><Link href={link.href} className="text-sm text-zinc-400 hover:text-white transition-colors duration-200">{link.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h4 className="text-white font-semibold mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-start gap-3"><Mail className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" /><a href="mailto:hello@nexussolutions.com" className="text-sm text-zinc-400 hover:text-white transition-colors">hello@nexussolutions.com</a></li>
              <li className="flex items-start gap-3"><Phone className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" /><a href="tel:+15551234567" className="text-sm text-zinc-400 hover:text-white transition-colors">+1 (555) 123-4567</a></li>
              <li className="flex items-start gap-3"><MapPin className="w-4 h-4 text-indigo-400 mt-1 flex-shrink-0" /><span className="text-sm text-zinc-400">123 Innovation Drive<br />San Francisco, CA 94105</span></li>
            </ul>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-500">&copy; {new Date().getFullYear()} Nexus Solutions. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Terms of Service</Link>
            <Link href="#" className="text-sm text-zinc-500 hover:text-white transition-colors">Privacy Policy</Link>
            <button onClick={scrollToTop} className="w-10 h-10 rounded-full glass flex items-center justify-center text-zinc-400 hover:text-white hover:bg-white/10 transition-all duration-300" aria-label="Scroll to top"><ArrowUp className="w-4 h-4" /></button>
          </div>
        </div>
      </div>
    </footer>
  );
}
