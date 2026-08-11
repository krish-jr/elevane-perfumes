'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { useToast } from '@/context/ToastContext';

export default function ContactPage() {
  const { showToast } = useToast();
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: 'General Inquiry',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
      showToast('Your message has been received by our Parisian concierge.');
    }, 800);
  };

  return (
    <div className="pt-28 pb-24 bg-[#080808] text-[#F5F0E8] min-h-screen">
      <div className="max-w-7xl mx-auto px-6 space-y-16">
        <div className="text-center max-w-2xl mx-auto space-y-4">
          <span className="text-xs uppercase tracking-[0.3em] text-[#C8A96B] font-medium block">
            Client Services & Concierge
          </span>
          <h1 className="font-serif text-4xl md:text-6xl text-[#F5F0E8] font-light">
            AT YOUR SERVICE
          </h1>
          <p className="text-xs md:text-sm text-[#F5F0E8]/60 font-light leading-relaxed">
            Our private fragrance advisors are at your disposal for scent consultations, custom gifting, and order inquiries.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Left Info Panel */}
          <div className="space-y-8 glass-panel p-8 border border-[#C8A96B]/20 h-fit">
            <h3 className="font-serif text-2xl text-[#F5F0E8]">PAISIAN ATELIER</h3>

            <div className="space-y-6 text-xs text-[#F5F0E8]/70 font-light">
              <div className="flex items-start gap-4">
                <MapPin className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F5F0E8] block font-normal uppercase tracking-wider mb-1">Flagship Boutique</strong>
                  <span>14 Rue du Faubourg Saint-Honoré, 75008 Paris, France</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Mail className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F5F0E8] block font-normal uppercase tracking-wider mb-1">Direct Correspondence</strong>
                  <span>concierge@elevane.com</span>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <Phone className="w-5 h-5 text-[#C8A96B] shrink-0 mt-0.5" />
                <div>
                  <strong className="text-[#F5F0E8] block font-normal uppercase tracking-wider mb-1">Private Telephone</strong>
                  <span>+33 (0)1 42 68 55 00</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Contact Form */}
          <div className="lg:col-span-2">
            {submitted ? (
              <div className="glass-panel p-12 text-center border border-[#C8A96B]/40 space-y-4">
                <CheckCircle2 className="w-12 h-12 text-[#C8A96B] mx-auto" />
                <h3 className="font-serif text-3xl text-[#F5F0E8]">MESSAGE RECEIVED</h3>
                <p className="text-xs text-[#F5F0E8]/70 max-w-md mx-auto leading-relaxed font-light">
                  Thank you for reaching out. A dedicated ÉLÉVANE concierge representative will reply within 24 hours.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="glass-panel p-8 md:p-12 space-y-6 border border-[#C8A96B]/20">
                <h3 className="font-serif text-2xl text-[#F5F0E8] uppercase tracking-wider">SEND AN INQUIRY</h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Your Name</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Henri de Valois"
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>

                  <div>
                    <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Email Address</label>
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="client@elevane.com"
                      className="w-full input-luxury px-4 py-3 text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Subject</label>
                  <select
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full input-luxury px-4 py-3 text-xs"
                  >
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Fragrance Consultation">Private Fragrance Consultation</option>
                    <option value="Bespoke Corporate Gifting">Bespoke Corporate Gifting</option>
                    <option value="Order Support">Order Support</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs uppercase tracking-widest text-[#F5F0E8]/70 block mb-2 font-medium">Message</label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="How may our concierge assist you today?"
                    className="w-full input-luxury px-4 py-3 text-xs resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-[#C8A96B] hover:bg-[#D8B97B] text-[#080808] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] transition-all flex items-center gap-2 shadow-lg disabled:opacity-50"
                >
                  <Send className="w-4 h-4" />
                  <span>{loading ? 'Transmitting...' : 'Send Message'}</span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
