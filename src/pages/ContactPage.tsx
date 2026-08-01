import React, { useState } from 'react';
import { MapPin, Phone, Send, MessageCircle, Clock, CheckCircle2 } from 'lucide-react';

export const ContactPage: React.FC = () => {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', contact: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="pt-28 pb-20 bg-[#0F0F0F] text-white min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Banner */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-[#C9A227] uppercase text-xs font-mono tracking-widest">Get In Touch</span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold mt-2 mb-4">Visit Our Cultural Flagship</h1>
          <p className="text-stone-400 text-xs sm:text-sm leading-relaxed">
            Experience authentic Ethiopian luxury craftsmanship in person at Shiro Meda, or connect directly with our private bespoke ordering specialists.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Direct Contact Cards */}
          <div className="space-y-6">
            <div className="bg-neutral-900/60 border border-[#C9A227]/30 p-6 rounded-2xl flex items-start gap-4 backdrop-blur-sm">
              <div className="p-3 bg-[#C9A227]/10 rounded-xl text-[#C9A227]">
                <MapPin className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#C9A227]">Physical Store Location</h3>
                <p className="text-stone-300 text-xs mt-1 leading-relaxed">
                  Shiro Meda Cultural Mall, Shop No. 98<br />
                  Addis Ababa, Ethiopia
                </p>
                <div className="flex items-center gap-1.5 text-[11px] text-stone-400 mt-2">
                  <Clock className="w-3.5 h-3.5 text-[#C9A227]" />
                  <span>Open Daily: 8:30 AM – 7:30 PM (EAT)</span>
                </div>
              </div>
            </div>

            <div className="bg-neutral-900/60 border border-[#C9A227]/30 p-6 rounded-2xl flex items-start gap-4 backdrop-blur-sm">
              <div className="p-3 bg-[#C9A227]/10 rounded-xl text-[#C9A227]">
                <Phone className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-base text-[#C9A227]">Direct Phone / Hotline</h3>
                <p className="text-stone-300 text-xs mt-1 font-mono">+251 91 217 2186</p>
                <div className="flex flex-wrap gap-2.5 mt-4">
                  <a
                    href="tel:+251912172186"
                    className="inline-flex items-center gap-1.5 bg-[#C9A227] text-black text-xs font-bold px-4 py-2 rounded-lg hover:bg-[#b08d20] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5" /> Call Now
                  </a>
                  <a
                    href="https://t.me/helentraditional"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-sky-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-sky-500 transition-colors"
                  >
                    <Send className="w-3.5 h-3.5" /> Telegram
                  </a>
                  <a
                    href="https://wa.me/251912172186"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 bg-emerald-600 text-white text-xs font-bold px-4 py-2 rounded-lg hover:bg-emerald-500 transition-colors"
                  >
                    <MessageCircle className="w-3.5 h-3.5" /> WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Interactive Map */}
            <div className="rounded-2xl overflow-hidden border border-stone-800 h-64 bg-stone-900 relative">
              <iframe
                title="Helen Traditional Cloth Shop Location Map"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3940.35339281729!2d38.7611!3d9.0625!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x164b85f67b5f5555%3A0x0!2sShiro%20Meda%20Market!5e0!3m2!1sen!2set!4v1680000000000!5m2!1sen!2set"
                className="w-full h-full border-0 grayscale opacity-80 hover:grayscale-0 transition-all duration-500"
                loading="lazy"
              />
            </div>
          </div>

          {/* Contact / Custom Order Inquiry Form */}
          <div className="bg-stone-900/80 border border-stone-800 p-8 rounded-2xl shadow-xl">
            <h3 className="font-serif font-bold text-xl text-white mb-2">Send Us a Message</h3>
            <p className="text-stone-400 text-xs mb-6">Looking for custom tailoring, wedding gowns, or diaspora delivery? Write to our team directly.</p>

            {submitted ? (
              <div className="p-8 text-center bg-stone-950 rounded-xl border border-[#C9A227]/30 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-[#C9A227] mx-auto" />
                <h4 className="font-serif font-bold text-lg text-white">Message Sent Successfully</h4>
                <p className="text-stone-400 text-xs">Thank you, {formData.name}. Our team will contact you shortly via {formData.contact}.</p>
                <button
                  onClick={() => { setSubmitted(false); setFormData({ name: '', contact: '', message: '' }); }}
                  className="mt-4 text-xs text-[#C9A227] hover:underline uppercase font-bold"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-4" onSubmit={handleSubmit}>
                <div>
                  <label className="block text-xs uppercase font-bold text-stone-300 mb-1">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="e.g. Sifan Tadesse"
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-stone-300 mb-1">Phone or Email *</label>
                  <input
                    type="text"
                    required
                    value={formData.contact}
                    onChange={(e) => setFormData({ ...formData, contact: e.target.value })}
                    placeholder="+251 9... or name@mail.com"
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase font-bold text-stone-300 mb-1">Inquiry Details / Custom Tailoring Request</label>
                  <textarea
                    rows={4}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Tell us about the dress design, size measurements, or event date..."
                    className="w-full bg-stone-950 border border-stone-800 rounded-lg px-4 py-3 text-xs focus:border-[#C9A227] outline-none text-white"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-[#C9A227] hover:bg-[#b08d20] text-black font-bold uppercase tracking-widest py-3.5 rounded-xl transition-colors text-xs shadow-lg shadow-[#C9A227]/10"
                >
                  Submit Inquiry
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
