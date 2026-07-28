import React, { useEffect, useState } from 'react';
import { MapPin, Phone, Mail, Send, CheckCircle2, Building, RefreshCw } from 'lucide-react';
import { apiService } from '../services/api';

export default function ContactSection() {
  const WHATSAPP_NUMBER = '923001234567';
  const [contactData, setContactData] = useState(null);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  useEffect(() => {
    apiService.getContactData().then(data => setContactData(data));
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      setErrorMsg('Please fill in all required fields.');
      return;
    }

    setErrorMsg('');
    setIsSubmitting(true);

    try {
      const message = `Name: ${formData.name}\nEmail: ${formData.email}\nMessage: ${formData.message}`;
      const whatsappUrl = `https://wa.me/${923172919178}?text=${encodeURIComponent(message)}`;
      window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
      setIsSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
    } catch (err) {
      setErrorMsg('Unable to open WhatsApp. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!contactData) return null;

  return (
    <section id="contact" className="py-24 bg-[#0B0C10] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="mb-16">
          <span className="text-[#E61C24] font-extrabold text-sm tracking-widest uppercase mb-2 block">
            — {contactData.headerTag}
          </span>
          <h2 className="text-3xl sm:text-5xl font-black text-white tracking-tight mb-4">
            {contactData.title}
          </h2>
          <p className="text-gray-300 text-base sm:text-lg max-w-2xl">
            {contactData.subtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Interactive Form (7 cols) */}
          <div className="lg:col-span-7 glass-panel p-6 sm:p-10 rounded-3xl border border-gray-800 bg-gradient-to-b from-[#111827] to-[#0B0C10]">
            
            {isSubmitted ? (
              <div className="py-12 flex flex-col items-center text-center animate-in zoom-in-95 duration-300">
                <div className="w-16 h-16 rounded-full bg-[#10B981]/20 border border-[#10B981]/40 flex items-center justify-center text-[#10B981] mb-6 shadow-lg shadow-[#10B981]/20">
                  <CheckCircle2 className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-extrabold text-white mb-2">Message Sent!</h3>
                <p className="text-sm text-gray-300 max-w-md mb-8">
                  Thank you for contacting JazzCash & MMBL. Our corporate team will review your inquiry and respond within 1–2 business days.
                </p>
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-gray-800 hover:bg-gray-700 text-white font-bold text-sm flex items-center gap-2 border border-gray-700 transition-colors"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Send another message</span>
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                <h3 className="text-xl font-bold text-white mb-2">Send Us a Direct Message</h3>

                {errorMsg && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs font-semibold">
                    {errorMsg}
                  </div>
                )}

                <div>
                  <label className="block text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    placeholder="Muhammad Ali"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-[#D11919] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-[#D11919] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-gray-400 uppercase tracking-wider mb-2">
                    Message *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Write your query regarding products, investor relations, or services..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl bg-gray-900/90 border border-gray-800 text-white placeholder-gray-500 focus:outline-none focus:border-[#D11919] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 rounded-xl bg-gradient-to-r from-[#D11919] to-[#E61C24] hover:from-[#B51313] hover:to-[#D11919] text-white font-bold text-base shadow-xl shadow-[#D11919]/25 hover:shadow-[#D11919]/40 transition-all flex items-center justify-center gap-2"
                >
                  {isSubmitting ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <Send className="w-4 h-4" />
                      <span>Submit Inquiry</span>
                    </>
                  )}
                </button>
              </form>
            )}

          </div>

          {/* Contact Details Panel (5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            <div className="glass-panel p-6 sm:p-8 rounded-3xl border border-gray-800 flex flex-col gap-6">
              <h3 className="text-xl font-bold text-white border-b border-gray-800 pb-4">
                Corporate Headquarters
              </h3>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D11919]/15 border border-[#D11919]/30 flex items-center justify-center text-[#E61C24] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase">HEAD OFFICE ADDRESS</span>
                  <p className="text-sm font-semibold text-white mt-0.5">{contactData.hq.address}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D11919]/15 border border-[#D11919]/30 flex items-center justify-center text-[#E61C24] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase">HELPLINE & SUPPORT</span>
                  <p className="text-sm font-semibold text-white mt-0.5">{contactData.hq.helpline}</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#D11919]/15 border border-[#D11919]/30 flex items-center justify-center text-[#E61C24] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <span className="text-xs font-bold text-gray-400 uppercase">OFFICIAL EMAIL</span>
                  <p className="text-sm font-semibold text-white mt-0.5">{contactData.hq.email}</p>
                </div>
              </div>
            </div>

            {/* Branch Network Badge Card */}
            <div className="glass-panel p-6 rounded-3xl border border-gray-800 bg-gradient-to-br from-[#D11919]/10 to-transparent flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-[#D11919] text-white flex items-center justify-center shrink-0 shadow-lg shadow-[#D11919]/30">
                <Building className="w-6 h-6" />
              </div>
              <div>
                <h4 className="text-lg font-black text-white">{contactData.hq.branches}</h4>
                <p className="text-xs text-gray-300 font-medium">Serving urban centers & rural districts across Pakistan</p>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
