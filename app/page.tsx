'use client'
import { useRef } from 'react'
import Link from 'next/link'
import { motion, useScroll, useTransform } from 'framer-motion'
import SectionReveal from '@/components/SectionReveal'
import CounterAnimation from '@/components/CounterAnimation'

const services = [
  { icon: '📱', title: 'Social Media Marketing', desc: 'Targeted campaigns that reach the right audience at the right time.' },
  { icon: '🎯', title: 'Social Media Management', desc: 'Full-service page management — strategy, posting, and growth.' },
  { icon: '🎥', title: 'Video & Cinematic Shooting', desc: 'Professional on-location shoots with cinematic-grade equipment.' },
  { icon: '📸', title: 'Professional Photo Shoots', desc: 'Product photography, brand shoots, and portraits that convert.' },
  { icon: '✂️', title: 'Post Production & Editing', desc: 'Reels, YouTube videos, color grading — polished for every platform.' },
  { icon: '📈', title: 'Platform Growth Strategy', desc: 'Data-driven roadmaps to grow your following and convert followers.' },
]

const steps = [
  { num: '01', title: 'Onboard', desc: 'We understand your business, goals, and audience inside-out.' },
  { num: '02', title: 'Strategy', desc: 'We build a custom content and growth plan tailored to your market.' },
  { num: '03', title: 'Execute', desc: 'We create, shoot, edit, and publish consistently on your behalf.' },
  { num: '04', title: 'Grow', desc: 'We track results and scale what works — relentlessly.' },
]

const testimonials = [
  {
    quote: 'Dark Studios transformed our Instagram. We started getting walk-in customers because of their Reels.',
    name: 'Rajesh K.',
    role: 'Shop Owner, Sikar',
  },
  {
    quote: 'Professional, creative, and always on time. Our YouTube channel grew 3x in just 2 months.',
    name: 'Priya S.',
    role: 'Content Creator',
  },
  {
    quote: 'They understood our school\'s vision and built an online presence that parents trust and respect.',
    name: 'Principal Verma',
    role: 'School, Jhunjhunu',
  },
]

const stats = [
  { end: 50, suffix: '+', label: 'Clients Served' },
  { end: 200, suffix: '+', label: 'Projects Delivered' },
  { end: 4, suffix: '', label: 'Platforms Mastered' },
  { end: 98, suffix: '%', label: 'Client Retention' },
]

const pricingCards = [
  {
    name: 'Starter',
    price: '₹24,999',
    period: '/month',
    desc: 'For Emerging Creators & Small Businesses',
    features: [
      'Instagram management (12 posts/month)',
      '4 professional Reels/month',
      'Content calendar & strategy',
      'Basic analytics reporting',
      'Community management',
      'Story creation (4/week)',
    ],
    missing: ['YouTube management', 'Video shoots', 'Dedicated account manager'],
    recommended: false,
    cta: 'Get Started',
  },
  {
    name: 'Professional',
    price: '₹59,999',
    period: '/month',
    desc: 'For Brands Ready to Scale',
    features: [
      'Instagram + YouTube management',
      '12 Reels + 4 YouTube videos/month',
      'Advanced content strategy',
      'Monthly analytics deep-dive',
      'Full community management',
      'Daily stories & engagement',
      '1 professional video shoot/month',
      'Thumbnail design system',
      'Dedicated account manager',
      'Priority support (< 4hr response)',
    ],
    missing: [],
    recommended: true,
    cta: 'Get Started',
  },
  {
    name: 'Dominance',
    price: 'Custom',
    period: ' pricing',
    desc: 'For Established Brands & Top Creators',
    features: [
      'All platforms covered',
      'Unlimited content creation',
      'Full brand strategy overhaul',
      'Weekly performance reviews',
      '24/7 community management',
      '2+ shoots/month',
      'Brand partnerships management',
      'Dedicated 3-person team',
    ],
    missing: [],
    recommended: false,
    cta: "Let's Talk",
  },
]

const heroWords = ['We', "Don't", 'Just', 'Post', 'Content.', 'We', 'Build', 'Digital', 'Empires.']

export default function HomePage() {
  const heroRef = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const heroScale = useTransform(scrollYProgress, [0, 1], [1.05, 1.0])

  return (
    <>
      {/* ── HERO ── */}
      <section ref={heroRef} className="relative min-h-screen flex items-center justify-center overflow-hidden">
        <motion.div
          className="absolute inset-0 bg-radial-gold"
          style={{ scale: heroScale }}
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_40%,rgba(201,168,76,0.06)_0%,transparent_70%)]" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center pt-24">
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-block mb-6 px-4 py-1.5 rounded-full border border-gold/25 text-gold text-xs font-inter tracking-widest uppercase"
          >
            Rajasthan&apos;s Premium Creative Agency
          </motion.div>

          <h1 className="font-syne font-bold text-4xl sm:text-6xl md:text-7xl leading-tight mb-6 overflow-hidden">
            {heroWords.map((word, i) => (
              <motion.span
                key={i}
                className={`inline-block mr-[0.25em] ${word === 'Empires.' || word === 'Digital' ? 'text-gold text-glow' : 'text-white'}`}
                initial={{ opacity: 0, y: 40 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] }}
              >
                {word}
              </motion.span>
            ))}
          </h1>

          <motion.p
            className="text-text-muted text-base sm:text-lg font-inter max-w-2xl mx-auto leading-relaxed mb-10"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.85 }}
          >
            Dark Studios India helps businesses, creators and brands dominate social media — and convert online attention into real offline results.
          </motion.p>

          <motion.div
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
          >
            <a
              href="https://wa.me/917742715314"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3.5 bg-gold text-bg font-semibold font-inter text-sm rounded-full hover:shadow-[0_0_30px_rgba(201,168,76,0.45)] transition-all duration-300 hover:scale-105"
            >
              Start Growing →
            </a>
            <Link
              href="/portfolio"
              className="px-8 py-3.5 rounded-full border border-gold/30 text-white text-sm font-inter font-medium hover:border-gold/60 hover:bg-gold/5 transition-all duration-300"
            >
              See Our Work
            </Link>
          </motion.div>

          <motion.div
            className="mt-16 flex flex-col items-center gap-2"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
          >
            <span className="text-text-dim text-xs font-inter tracking-widest uppercase">Scroll</span>
            <motion.div
              className="w-[1px] h-8 bg-gold/40"
              animate={{ scaleY: [0, 1, 0], originY: 0 }}
              transition={{ duration: 1.5, repeat: Infinity }}
            />
          </motion.div>
        </div>
      </section>

      {/* ── SERVICES OVERVIEW ── */}
      <section className="py-24 px-4 sm:px-6 max-w-7xl mx-auto">
        <SectionReveal className="text-center mb-16">
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">Full-spectrum creative services</p>
          <h2 className="font-syne font-bold text-3xl sm:text-5xl text-white">What We Do</h2>
        </SectionReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s, i) => (
            <SectionReveal key={s.title} delay={i * 0.07}>
              <div className="glass glass-hover rounded-2xl p-6 h-full">
                <div className="text-3xl mb-4">{s.icon}</div>
                <h3 className="font-syne font-semibold text-white text-lg mb-2">{s.title}</h3>
                <p className="text-text-muted text-sm font-inter leading-relaxed">{s.desc}</p>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* ── HOW WE WORK ── */}
      <section className="py-24 px-4 sm:px-6 bg-surface/40 border-y border-gold/8">
        <div className="max-w-6xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">Our Process</p>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl text-white">How We Work</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 relative">
            {/* Connecting line desktop */}
            <div className="hidden lg:block absolute top-8 left-[12.5%] right-[12.5%] h-[1px] bg-gradient-to-r from-transparent via-gold/40 to-transparent" />

            {steps.map((step, i) => (
              <SectionReveal key={step.num} delay={i * 0.1}>
                <div className="flex flex-col items-center text-center p-6 glass glass-hover rounded-2xl">
                  <div className="w-14 h-14 rounded-full border border-gold/30 flex items-center justify-center mb-4 bg-gold/5">
                    <span className="text-gold font-syne font-bold text-lg">{step.num}</span>
                  </div>
                  <h3 className="font-syne font-semibold text-white text-lg mb-2">{step.title}</h3>
                  <p className="text-text-muted text-sm font-inter leading-relaxed">{step.desc}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── STATS ── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <div className="glass rounded-3xl p-10 sm:p-14 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center border border-gold/15">
            {stats.map((s) => (
              <div key={s.label}>
                <p className="font-syne font-bold text-4xl sm:text-5xl text-gold mb-2">
                  <CounterAnimation end={s.end} suffix={s.suffix} />
                </p>
                <p className="text-text-muted text-sm font-inter">{s.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className="py-24 px-4 sm:px-6 bg-surface/40 border-y border-gold/8">
        <div className="max-w-6xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">Social Proof</p>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl text-white">What Clients Say</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {testimonials.map((t, i) => (
              <SectionReveal key={t.name} delay={i * 0.1}>
                <div className="glass glass-hover rounded-2xl p-7 h-full flex flex-col">
                  <div className="flex gap-0.5 mb-5">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-4 h-4 text-gold" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-text-muted text-sm font-inter leading-relaxed flex-1 italic mb-6">&ldquo;{t.quote}&rdquo;</p>
                  <div>
                    <p className="text-white font-syne font-semibold text-sm">{t.name}</p>
                    <p className="text-text-dim text-xs font-inter mt-0.5">{t.role}</p>
                  </div>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* ── PRICING PREVIEW ── */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <SectionReveal className="text-center mb-16">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">Transparent Pricing</p>
            <h2 className="font-syne font-bold text-3xl sm:text-5xl text-white">Simple Transparent Pricing</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {pricingCards.map((p, i) => (
              <SectionReveal key={p.name} delay={i * 0.1}>
                <div className={`glass rounded-2xl p-7 h-full flex flex-col relative ${p.recommended ? 'border border-gold/50 shadow-[0_0_40px_rgba(201,168,76,0.1)]' : ''}`}>
                  {p.recommended && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-bg text-xs font-semibold font-inter rounded-full">RECOMMENDED</div>
                  )}
                  <h3 className="font-syne font-bold text-white text-xl mb-1">{p.name}</h3>
                  <div className="flex items-baseline gap-1 mb-1">
                    <span className="font-syne font-bold text-3xl text-gold">{p.price}</span>
                    <span className="text-text-muted text-sm font-inter">{p.period}</span>
                  </div>
                  <p className="text-text-dim text-xs font-inter mb-6">{p.desc}</p>
                  <ul className="flex flex-col gap-2 flex-1 mb-6">
                    {p.features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-2 text-sm text-text-muted font-inter">
                        <span className="text-gold mt-0.5">✓</span> {f}
                      </li>
                    ))}
                    {p.features.length > 4 && (
                      <li className="text-xs text-text-dim font-inter mt-1">+ {p.features.length - 4} more features</li>
                    )}
                  </ul>
                  <a
                    href="https://wa.me/917742715314"
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`block text-center py-3 rounded-full text-sm font-semibold font-inter transition-all duration-300 ${
                      p.recommended
                        ? 'bg-gold text-bg hover:shadow-[0_0_20px_rgba(201,168,76,0.4)]'
                        : 'border border-gold/30 text-white hover:border-gold/60'
                    }`}
                  >
                    {p.cta}
                  </a>
                </div>
              </SectionReveal>
            ))}
          </div>

          <div className="text-center">
            <Link href="/pricing" className="inline-flex items-center gap-2 text-gold text-sm font-inter font-medium hover:underline">
              View All Plan Details →
            </Link>
          </div>
        </div>
      </section>

      {/* ── FINAL CTA ── */}
      <section className="py-24 px-4 sm:px-6">
        <SectionReveal>
          <div className="max-w-4xl mx-auto glass rounded-3xl p-12 sm:p-20 text-center border border-gold/20 shadow-[0_0_80px_rgba(201,168,76,0.07)]">
            <h2 className="font-syne font-bold text-3xl sm:text-5xl text-white mb-5 leading-tight">
              Ready to Dominate<br /><span className="text-gold">Your Market?</span>
            </h2>
            <p className="text-text-muted text-base font-inter mb-10 max-w-xl mx-auto">
              Let&apos;s talk about your goals. We&apos;ll build the rest.
            </p>
            <a
              href="https://wa.me/917742715314"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-10 py-4 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_40px_rgba(201,168,76,0.5)] transition-all duration-300 hover:scale-105"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
              Chat on WhatsApp
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
