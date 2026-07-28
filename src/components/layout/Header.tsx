import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { Button } from '../ui/Button';
import { LogoMark } from '../ui/LogoMark';

const navLinks = [
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#work' },
  { name: 'Process', href: '#process' },
  { name: 'Pricing', href: '#pricing' },
  { name: 'FAQ', href: '#faq' },
  { name: 'Contact', href: '#contact' },
];

export const Header: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [hoveredNav, setHoveredNav] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-white/85 backdrop-blur-xl shadow-[0_10px_30px_rgba(11,37,69,0.08)] border-b border-[#DCEAFB]/80 py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Mark + Wordmark with subtle 3D hover tilt */}
          <a href="#" className="flex items-center gap-2.5 group">
            <motion.div
              whileHover={{ rotateY: 15, rotateX: -10, scale: 1.06, z: 20 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
              style={{ perspective: 600 }}
            >
              <LogoMark size={38} className="shadow-xs group-hover:shadow-[0_8px_20px_rgba(56,189,248,0.3)] transition-shadow rounded-xl" />
            </motion.div>
            <div className="flex flex-col">
              <span className="font-display font-bold text-lg tracking-tight text-[#0B2545] leading-tight">
                Officien<span className="text-[#1478D4]">Hub</span>
              </span>
              <span className="text-[10px] font-mono text-[#3E5878] tracking-wider uppercase -mt-0.5">
                Work smart. Grow together.
              </span>
            </div>
          </a>

          {/* Desktop Nav Links in a 3D Glassmorphic Capsule */}
          <nav className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/70 backdrop-blur-md border border-[#DCEAFB]/90 shadow-[0_4px_16px_rgba(11,37,69,0.04)] hover:shadow-[0_8px_24px_rgba(56,189,248,0.15)] hover:border-[#38BDF8]/60 transition-all duration-300">
            {navLinks.map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onMouseEnter={() => setHoveredNav(link.name)}
                onMouseLeave={() => setHoveredNav(null)}
                whileHover={{ y: -2 }}
                transition={{ duration: 0.2 }}
                className="relative px-4 py-1.5 text-xs font-mono font-semibold tracking-wider text-[#3E5878] hover:text-[#0B2545] transition-colors rounded-full uppercase"
              >
                {/* 3D Soft Hover Pill */}
                {hoveredNav === link.name && (
                  <motion.div
                    layoutId="3d-nav-hover"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ type: 'spring', stiffness: 400, damping: 30 }}
                    className="absolute inset-0 bg-[#F4F9FF] border border-[#38BDF8]/40 rounded-full shadow-[0_4px_12px_rgba(56,189,248,0.15)] -z-10"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </motion.a>
            ))}
          </nav>

          {/* Right Tactile 3D CTA Button */}
          <div className="hidden md:flex items-center">
            <motion.div
              whileHover={{ y: -3, scale: 1.02 }}
              whileTap={{ y: 1, scale: 0.98 }}
              transition={{ type: 'spring', stiffness: 400, damping: 25 }}
            >
              <Button
                as="a"
                href="#contact"
                size="sm"
                variant="primary"
                className="shadow-[0_6px_20px_rgba(20,120,212,0.25)] hover:shadow-[0_10px_28px_rgba(20,120,212,0.4)] transition-shadow"
              >
                Book a Call
              </Button>
            </motion.div>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden p-2 rounded-xl text-[#0B2545] hover:bg-[#F4F9FF] border border-transparent hover:border-[#DCEAFB] transition-colors focus:outline-none focus:ring-2 focus:ring-[#1478D4]"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile 3D Perspective Slide-in Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20, rotateX: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, rotateX: 0, scale: 1 }}
            exit={{ opacity: 0, y: -20, rotateX: -10, scale: 0.96 }}
            transition={{ type: 'spring', stiffness: 350, damping: 28 }}
            style={{ perspective: 1000 }}
            className="md:hidden fixed inset-x-4 top-[75px] bg-white/95 backdrop-blur-xl border border-[#DCEAFB] rounded-3xl shadow-[0_20px_50px_rgba(11,37,69,0.18)] p-6 flex flex-col gap-5 z-40 overflow-hidden"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link, idx) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  initial={{ opacity: 0, x: -15 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.04 }}
                  whileHover={{ x: 6, color: '#1478D4' }}
                  className="text-base font-bold font-display text-[#0B2545] py-2 px-3 rounded-xl hover:bg-[#F4F9FF] border border-transparent hover:border-[#DCEAFB] transition-all flex items-center justify-between"
                >
                  <span>{link.name}</span>
                  <span className="text-xs font-mono text-[#38BDF8] opacity-0 group-hover:opacity-100 font-normal">→</span>
                </motion.a>
              ))}
            </nav>
            <div className="pt-2 border-t border-[#DCEAFB]">
              <Button
                as="a"
                href="#contact"
                size="md"
                variant="primary"
                className="w-full text-center shadow-md"
                onClick={() => setMobileMenuOpen(false)}
              >
                Book a Call
              </Button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
