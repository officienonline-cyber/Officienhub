import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check, ArrowRight, Video, Users, Sparkles, Repeat, BarChart3, Hash } from 'lucide-react';
import type { Service } from '../../data/services';
import { Button } from './Button';

interface ServiceDetailModalProps {
  service: Service | null;
  onClose: () => void;
}

const iconMap: Record<string, React.ReactNode> = {
  Video: <Video className="w-6 h-6" />,
  Users: <Users className="w-6 h-6" />,
  Sparkles: <Sparkles className="w-6 h-6" />,
  Repeat: <Repeat className="w-6 h-6" />,
  BarChart3: <BarChart3 className="w-6 h-6" />,
  Hash: <Hash className="w-6 h-6" />,
};

export const ServiceDetailModal: React.FC<ServiceDetailModalProps> = ({ service, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (service) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [service, onClose]);

  if (!service) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop overlay */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#0B2545]/70 backdrop-blur-md"
        />

        {/* Modal Window Container */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          transition={{ type: 'spring', stiffness: 350, damping: 28 }}
          className="relative w-full max-w-2xl bg-white rounded-3xl border border-[#DCEAFB] shadow-2xl overflow-hidden z-10 my-8 max-h-[90vh] flex flex-col"
        >
          {/* Header Bar */}
          <div className="p-6 sm:p-8 bg-[#F4F9FF] border-b border-[#DCEAFB] relative">
            <button
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white border border-[#DCEAFB] text-[#0B2545] hover:border-[#38BDF8] hover:text-[#1478D4] flex items-center justify-center transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="font-mono text-xs font-bold text-[#1478D4] bg-white px-3 py-1 rounded-full border border-[#DCEAFB]">
                SERVICE {service.number}
              </span>
              {service.badge && (
                <span className="text-xs font-mono font-semibold tracking-wider text-white bg-[#1478D4] px-3 py-1 rounded-full uppercase">
                  {service.badge}
                </span>
              )}
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#1478D4] text-white flex items-center justify-center shrink-0 shadow-sm">
                {iconMap[service.iconName] || <Video className="w-6 h-6" />}
              </div>
              <div>
                <h3 className="text-2xl font-bold font-display text-[#0B2545]">
                  {service.title}
                </h3>
                <p className="text-sm text-[#3E5878] mt-1 leading-relaxed">
                  {service.description}
                </p>
              </div>
            </div>
          </div>

          {/* Modal Scrollable Body */}
          <div className="p-6 sm:p-8 space-y-8 overflow-y-auto">
            {/* Ideal For Callout */}
            <div className="p-4 rounded-2xl bg-[#F4F9FF] border border-[#DCEAFB]/80 text-xs text-[#3E5878] flex items-start gap-3">
              <span className="font-mono font-bold text-[#1478D4] uppercase tracking-wider shrink-0">IDEAL FOR:</span>
              <span className="font-medium text-[#0B2545]">{service.details.idealFor}</span>
            </div>

            {/* What's Included / Deliverables */}
            <div>
              <h4 className="text-xs font-mono font-bold text-[#0B2545] uppercase tracking-wider mb-4">
                Key Deliverables Included
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {service.details.deliverables.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#3E5878] bg-white p-3 rounded-xl border border-[#DCEAFB]">
                    <div className="w-4 h-4 rounded-full bg-[#38BDF8]/20 text-[#1478D4] flex items-center justify-center shrink-0 mt-0.5">
                      <Check className="w-3 h-3" />
                    </div>
                    <span className="leading-normal">{item}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Working Process */}
            <div>
              <h4 className="text-xs font-mono font-bold text-[#0B2545] uppercase tracking-wider mb-4">
                Execution Workflow
              </h4>
              <div className="space-y-3">
                {service.details.process.map((step, idx) => (
                  <div key={idx} className="flex items-start gap-3 text-xs text-[#3E5878]">
                    <span className="w-6 h-6 rounded-full bg-[#F4F9FF] border border-[#DCEAFB] text-[#1478D4] font-mono font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <span className="pt-1 leading-normal text-[#0B2545] font-medium">{step}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* ROI Benefits */}
            <div>
              <h4 className="text-xs font-mono font-bold text-[#0B2545] uppercase tracking-wider mb-3">
                Expected Brand Impact & ROI
              </h4>
              <ul className="space-y-2 text-xs text-[#3E5878] list-disc list-inside">
                {service.details.benefits.map((benefit, idx) => (
                  <li key={idx} className="leading-relaxed">
                    <span className="text-[#0B2545] font-semibold">{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Modal Footer CTA */}
          <div className="p-6 bg-[#F4F9FF] border-t border-[#DCEAFB] flex flex-col sm:flex-row items-center justify-between gap-4">
            <span className="text-xs text-[#3E5878]">
              Ready to scale with {service.title}?
            </span>
            <Button
              as="a"
              href="#contact"
              variant="primary"
              size="md"
              className="w-full sm:w-auto gap-2"
              onClick={onClose}
            >
              Book This Service
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
