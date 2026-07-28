import React from 'react';
import { ArrowUpRight, Globe, Mail } from 'lucide-react';
import { LogoMark } from '../ui/LogoMark';
import { Button } from '../ui/Button';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#0B2545] text-white pt-20 pb-12 border-t border-[#1478D4]/20 relative overflow-hidden">
      {/* Subtle Background Glow */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#1478D4]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* 4-Column Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">

          {/* Column 1: Brand & Tagline */}
          <div className="lg:col-span-4 space-y-5">
            <a href="#" className="flex items-center gap-2.5">
              <LogoMark size={38} />
              <span className="font-display font-bold text-xl tracking-tight text-white">
                Officien<span className="text-[#38BDF8]">Hub</span>
              </span>
            </a>

            <p className="text-sm text-white/70 leading-relaxed max-w-sm">
              Work smart. Grow together.
              <br />
              The social media content, UGC, and growth management agency built for D2C e-commerce brands.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://www.instagram.com/officienhub/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#0B2545] flex items-center justify-center transition-all duration-300 text-white"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                </svg>
              </a>

              <a
                href="https://www.linkedin.com/company/officien-hub/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#0B2545] flex items-center justify-center transition-all duration-300 text-white"
              >
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
                </svg>
              </a>

              <a
                href="https://www.officienhub.in/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Website"
                className="w-10 h-10 rounded-full bg-white/5 border border-white/10 hover:border-[#38BDF8] hover:bg-[#38BDF8] hover:text-[#0B2545] flex items-center justify-center transition-all duration-300 text-white"
              >
                <Globe className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Column 2: Services Links */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
              Services
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#services" className="hover:text-white transition-colors">Social Media Content Creation</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">UGC for D2C Brands</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">AI Copywriting & LinkedIn</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Video Content Repurposing</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Social Media Management</a></li>
              <li><a href="#services" className="hover:text-white transition-colors">Hashtag & SEO Strategy</a></li>
            </ul>
          </div>

          {/* Column 3: Company Navigation */}
          <div className="lg:col-span-2 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
              Company
            </h4>
            <ul className="space-y-2.5 text-sm text-white/70">
              <li><a href="#work" className="hover:text-white transition-colors">Our Work</a></li>
              <li><a href="#process" className="hover:text-white transition-colors">Weekly Process</a></li>
              <li><a href="#pricing" className="hover:text-white transition-colors">Pricing Plans</a></li>
              <li><a href="#faq" className="hover:text-white transition-colors">FAQ</a></li>
              <li><a href="#contact" className="hover:text-white transition-colors">Book a Call</a></li>
            </ul>
          </div>

          {/* Column 4: Contact & CTA */}
          <div className="lg:col-span-3 space-y-4">
            <h4 className="text-xs font-mono font-bold tracking-widest text-[#38BDF8] uppercase">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-white/70">
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#38BDF8]" />
                <a href="mailto:officien.online@gmail.com" className="hover:text-white transition-colors">
                  officien.online@gmail.com
                </a>
              </p>
              <p className="flex items-center gap-2">
                <Globe className="w-4 h-4 text-[#38BDF8]" />
                <a href="https://www.officienhub.in/" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors flex items-center gap-1">
                  www.officienhub.in
                  <ArrowUpRight className="w-3 h-3" />
                </a>
              </p>
            </div>
            <div className="pt-2">
              <Button as="a" href="#contact" variant="primary" size="sm" className="w-full text-center">
                Book a Free Audit
              </Button>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-white/50">
          <p>© {new Date().getFullYear()} Officien Hub. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
};
