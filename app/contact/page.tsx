'use client'
import { useState } from 'react'
import SectionReveal from '@/components/SectionReveal'

export default function ContactPage() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleWhatsApp = () => {
    const text = `Hi Dark Studios India!

Name: ${form.name}
Email: ${form.email}
Phone: ${form.phone}

Message:
${form.message}`
    const url = `https://wa.me/917742715314?text=${encodeURIComponent(text)}`
    window.open(url, '_blank')
  }

  const isValid = form.name.trim() && form.message.trim()

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 sm:px-6 text-center">
        <SectionReveal>
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-4">Get In Touch</p>
          <h1 className="font-syne font-bold text-4xl sm:text-6xl text-white mb-5">Let&apos;s Work Together</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="text-text-muted font-inter text-base sm:text-lg max-w-xl mx-auto">
            Tell us what you&apos;re working on. We&apos;ll respond within a few hours.
          </p>
        </SectionReveal>
      </section>

      {/* Content */}
      <section className="pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left — Contact info */}
          <SectionReveal>
            <div className="flex flex-col gap-4">
              <h2 className="font-syne font-bold text-white text-2xl mb-2">Reach Out Directly</h2>

              <a href="https://wa.me/917742715314" target="_blank" rel="noopener noreferrer"
                className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-[#25D366]/10 border border-[#25D366]/20 flex items-center justify-center text-xl">📱</div>
                <div>
                  <p className="text-text-dim text-xs font-inter mb-0.5">WhatsApp</p>
                  <p className="text-white font-inter font-medium text-sm">+91 77427 15314</p>
                </div>
              </a>

              <a href="mailto:dgdarkghost39@gmail.com"
                className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-xl">📧</div>
                <div>
                  <p className="text-text-dim text-xs font-inter mb-0.5">Email</p>
                  <p className="text-white font-inter font-medium text-sm">dgdarkghost39@gmail.com</p>
                </div>
              </a>

              <div className="glass rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-gold/10 border border-gold/20 flex items-center justify-center text-xl">📍</div>
                <div>
                  <p className="text-text-dim text-xs font-inter mb-0.5">Location</p>
                  <p className="text-white font-inter font-medium text-sm">Rajasthan, India</p>
                </div>
              </div>

              <a href="https://instagram.com/dg._.aryan.39" target="_blank" rel="noopener noreferrer"
                className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-pink-500/10 border border-pink-500/20 flex items-center justify-center text-xl">📷</div>
                <div>
                  <p className="text-text-dim text-xs font-inter mb-0.5">Instagram</p>
                  <p className="text-white font-inter font-medium text-sm">@dg._.aryan.39</p>
                </div>
              </a>

              <a href="https://facebook.com/darkstudiosindia" target="_blank" rel="noopener noreferrer"
                className="glass glass-hover rounded-2xl p-5 flex items-center gap-4">
                <div className="w-11 h-11 rounded-full bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-xl">📘</div>
                <div>
                  <p className="text-text-dim text-xs font-inter mb-0.5">Facebook</p>
                  <p className="text-white font-inter font-medium text-sm">Dark Studios India</p>
                </div>
              </a>
            </div>
          </SectionReveal>

          {/* Right — Form */}
          <SectionReveal delay={0.1}>
            <div className="glass rounded-2xl p-7 sm:p-9">
              <h2 className="font-syne font-bold text-white text-xl mb-6">Send a Message</h2>

              <div className="flex flex-col gap-4">
                <div>
                  <label className="text-text-dim text-xs font-inter mb-1.5 block">Your Name *</label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Rahul Sharma"
                    className="w-full bg-surface/60 border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-text-dim text-xs font-inter mb-1.5 block">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="rahul@example.com"
                    className="w-full bg-surface/60 border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-text-dim text-xs font-inter mb-1.5 block">Phone Number</label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98765 43210"
                    className="w-full bg-surface/60 border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors"
                  />
                </div>

                <div>
                  <label className="text-text-dim text-xs font-inter mb-1.5 block">Message *</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    rows={5}
                    placeholder="Tell us about your business, goals, or what you need..."
                    className="w-full bg-surface/60 border border-gold/15 rounded-xl px-4 py-3 text-white text-sm font-inter placeholder:text-text-dim focus:outline-none focus:border-gold/40 transition-colors resize-none"
                  />
                </div>

                <button
                  onClick={handleWhatsApp}
                  disabled={!isValid}
                  className="w-full py-3.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_25px_rgba(201,168,76,0.4)] transition-all duration-300 disabled:opacity-40 disabled:cursor-not-allowed hover:scale-[1.02]"
                >
                  Send via WhatsApp →
                </button>

                <p className="text-text-dim text-xs font-inter text-center">
                  This will open WhatsApp with your message pre-filled.
                </p>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>
    </>
  )
}
