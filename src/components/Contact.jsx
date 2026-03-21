import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiCheck, FiArrowRight } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    await new Promise((resolve) => setTimeout(resolve, 1000));
    setStatus('success');
    setFormData({ name: '', email: '', message: '' });
    setTimeout(() => setStatus(''), 4000);
  };

  return (
    <section id="contact" className="py-20 px-6 bg-white text-slate-900 border-t border-slate-100">
      <div className="max-w-5xl mx-auto">

        {/* Tightened Header */}
        <div className="mb-12">
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-4xl md:text-5xl font-bold tracking-tighter mb-4"
          >
            Let's <span className="text-yellow-500 italic font-light">Connect.</span>
          </motion.h2>
          <p className="text-lg text-slate-400 font-light max-w-lg leading-snug">
            Reach out to our team and we'll get back to you shortly.
          </p>
        </div>

        {/* Reduced gap from gap-20 to gap-8 */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">

          {/* Left Side: Compact Details */}
          <div className="lg:col-span-4 space-y-6">
            {[
              { icon: <FiMail />, label: "Email", val: "hello@curvy.com" },
              { icon: <FiPhone />, label: "Phone", val: "+1 (555) 123-4567" },
              { icon: <FiMapPin />, label: "Office", val: "San Francisco, CA" }
            ].map((item, i) => (
              <div key={i} className="flex items-center gap-4 p-4 bg-slate-50 rounded-xl border border-slate-100">
                <div className="text-yellow-600 shrink-0">
                  {React.cloneElement(item.icon, { size: 18 })}
                </div>
                <div>
                  <h4 className="text-[10px] font-black uppercase tracking-widest text-slate-400 leading-none mb-1">{item.label}</h4>
                  <p className="text-sm font-bold">{item.val}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right Side: Form (Closer to the left side) */}
          <div className="lg:col-span-8 bg-slate-50 p-8 rounded-2xl border border-slate-100">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-500 transition-all"
                    placeholder="Jane Doe"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-500 transition-all"
                    placeholder="jane@example.com"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold uppercase tracking-widest text-slate-400">Message</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="3"
                  className="w-full bg-white border border-slate-200 rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-yellow-500 transition-all resize-none"
                  placeholder="How can we help?"
                ></textarea>
              </div>

              <div className="flex items-center justify-between pt-2">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="flex items-center gap-2 px-8 py-3 bg-black text-white text-xs font-bold uppercase tracking-widest rounded-lg hover:bg-yellow-500 hover:text-black transition-all disabled:opacity-50"
                >
                  {status === 'submitting' ? 'Sending...' : 'Send Message'}
                  <FiArrowRight />
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-xs font-bold text-green-600 flex items-center gap-1"
                    >
                      <FiCheck /> RECEIVED
                    </motion.p>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>

        </div>
      </div>
    </section>
  );
};

export default Contact;