import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Send, CheckCircle2, MessageSquare, Calendar } from 'lucide-react';
import { SectionLabel } from '../ui/SectionLabel';
import { Button } from '../ui/Button';

interface ContactFormData {
  name: string;
  email: string;
  website: string;
  message: string;
}

export const ContactCTA: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      const response = await fetch('https://formsubmit.co/ajax/officien.online@gmail.com', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          _subject: `New Content Audit Request from ${data.name}`,
          _template: 'table',
          _captcha: 'false',
          Name: data.name,
          Email: data.email,
          'Instagram / Website': data.website,
          'Social Media Goals / Message': data.message,
        }),
      });

      if (response.ok) {
        console.log('Form successfully sent to officien.online@gmail.com');
      }
    } catch (error) {
      console.error('Error submitting form:', error);
    } finally {
      setSubmitted(true);
      reset();
    }
  };

  return (
    <section id="contact" className="py-20 md:py-32 bg-[#F4F9FF] border-y border-[#DCEAFB]/80 relative overflow-hidden">
      {/* Background Subtle Accent Lights */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-gradient-to-bl from-[#38BDF8]/15 via-transparent to-transparent blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-gradient-to-tr from-[#1478D4]/10 via-transparent to-transparent blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Direct Call & Messaging CTAs */}
          <div className="lg:col-span-5 space-y-6">
            <SectionLabel>GET IN TOUCH</SectionLabel>

            <h2 className="text-h2 text-[#0B2545]">
              Let's build your next month of content
            </h2>

            <p className="text-body-l text-[#3E5878]">
              Ready to take social media completely off your plate? Book a free audit call or leave us a message. We respond within 4 business hours.
            </p>

            {/* Quick Action Cards */}
            <div className="space-y-4 pt-4">
              <a
                href="https://calendly.com"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#DCEAFB] hover:border-[#38BDF8] hover:shadow-[0_8px_24px_rgba(56,189,248,0.12)] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F4F9FF] border border-[#DCEAFB] flex items-center justify-center text-[#1478D4] group-hover:bg-[#1478D4] group-hover:text-white transition-colors">
                  <Calendar className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0B2545] group-hover:text-[#1478D4] transition-colors">
                    Schedule a 15-Min Strategy Call
                  </h4>
                  <p className="text-xs text-[#3E5878]">Directly pick a slot on Calendly</p>
                </div>
              </a>

              <a
                href="https://wa.me/919000000000"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-4 rounded-2xl bg-white border border-[#DCEAFB] hover:border-[#38BDF8] hover:shadow-[0_8px_24px_rgba(56,189,248,0.12)] transition-all group"
              >
                <div className="w-12 h-12 rounded-xl bg-[#F4F9FF] border border-[#DCEAFB] flex items-center justify-center text-[#1478D4] group-hover:bg-[#1478D4] group-hover:text-white transition-colors">
                  <MessageSquare className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-[#0B2545] group-hover:text-[#1478D4] transition-colors">
                    Chat with Us on WhatsApp
                  </h4>
                  <p className="text-xs text-[#3E5878]">Instant Q&A with our growth team</p>
                </div>
              </a>
            </div>
          </div>

          {/* Right Column: React Hook Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#DCEAFB] shadow-md relative">
              {submitted ? (
                <div className="py-12 text-center space-y-4">
                  <div className="w-16 h-16 rounded-full bg-[#F4F9FF] border border-[#38BDF8] text-[#1478D4] flex items-center justify-center mx-auto">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-h3 text-[#0B2545]">Audit Request Received!</h3>
                  <p className="text-body max-w-md mx-auto text-[#3E5878]">
                    Thank you! Our creative strategist is reviewing your brand profile and will reach out with your audit breakdown via email.
                  </p>
                  <Button variant="secondary" onClick={() => setSubmitted(false)}>
                    Send Another Message
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                  <h3 className="text-xl font-bold font-display text-[#0B2545] mb-2">
                    Request a Free Content Audit
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {/* Name */}
                    <div>
                      <label className="block text-xs font-mono font-semibold text-[#0B2545] mb-2 uppercase">
                        Your Name *
                      </label>
                      <input
                        type="text"
                        placeholder="Rohan Sharma"
                        {...register('name', { required: 'Name is required' })}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F4F9FF] border ${
                          errors.name ? 'border-red-400' : 'border-[#DCEAFB]'
                        } text-sm text-[#0B2545] focus:outline-none focus:border-[#1478D4] focus:bg-white transition-all`}
                      />
                      {errors.name && (
                        <p className="text-xs text-red-500 mt-1">{errors.name.message}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-mono font-semibold text-[#0B2545] mb-2 uppercase">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        placeholder="rohan@yourbrand.com"
                        {...register('email', {
                          required: 'Email is required',
                          pattern: {
                            value: /^\S+@\S+$/i,
                            message: 'Invalid email format',
                          },
                        })}
                        className={`w-full px-4 py-3 rounded-xl bg-[#F4F9FF] border ${
                          errors.email ? 'border-red-400' : 'border-[#DCEAFB]'
                        } text-sm text-[#0B2545] focus:outline-none focus:border-[#1478D4] focus:bg-white transition-all`}
                      />
                      {errors.email && (
                        <p className="text-xs text-red-500 mt-1">{errors.email.message}</p>
                      )}
                    </div>
                  </div>

                  {/* Instagram / Website */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#0B2545] mb-2 uppercase">
                      Instagram Handle or Website URL *
                    </label>
                    <input
                      type="text"
                      placeholder="@yourbrand or https://yourbrand.com"
                      {...register('website', { required: 'Brand handle or URL is required' })}
                      className={`w-full px-4 py-3 rounded-xl bg-[#F4F9FF] border ${
                        errors.website ? 'border-red-400' : 'border-[#DCEAFB]'
                      } text-sm text-[#0B2545] focus:outline-none focus:border-[#1478D4] focus:bg-white transition-all`}
                    />
                    {errors.website && (
                      <p className="text-xs text-red-500 mt-1">{errors.website.message}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-xs font-mono font-semibold text-[#0B2545] mb-2 uppercase">
                      What are your main social media goals?
                    </label>
                    <textarea
                      rows={4}
                      placeholder="Tell us about your current channels, target audience, or challenges..."
                      {...register('message')}
                      className="w-full px-4 py-3 rounded-xl bg-[#F4F9FF] border border-[#DCEAFB] text-sm text-[#0B2545] focus:outline-none focus:border-[#1478D4] focus:bg-white transition-all resize-none"
                    />
                  </div>

                  {/* Submit Button */}
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    variant="primary"
                    size="lg"
                    className="w-full gap-2"
                  >
                    {isSubmitting ? 'Sending Request...' : 'Send Free Audit Request'}
                    <Send className="w-4 h-4" />
                  </Button>

                  <p className="text-[11px] text-center text-[#3E5878]">
                    We respect your privacy. No spam ever.
                  </p>
                </form>
              )}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
