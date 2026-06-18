import SectionReveal from '@/components/SectionReveal'

const plans = [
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
      '2+ professional shoots/month',
      'Brand partnerships management',
      'Creator management & PR',
      'Dedicated 3-person team',
      'Priority 1-hour support',
    ],
    missing: [],
    recommended: false,
    cta: "Let's Talk",
  },
]

const faqs = [
  {
    q: 'Can I switch plans after starting?',
    a: 'Yes. You can upgrade or downgrade at any time. We\'ll adjust your plan from the next billing cycle.',
  },
  {
    q: 'Are the shoots included or extra?',
    a: 'The Professional plan includes 1 shoot/month. Starter doesn\'t include shoots — these can be added as an add-on. Dominance includes 2+ shoots.',
  },
  {
    q: 'What platforms do you manage?',
    a: 'We specialise in Instagram, Facebook, and YouTube. Additional platforms can be added to any plan.',
  },
  {
    q: 'Do you work with businesses outside Rajasthan?',
    a: 'Yes. Content strategy, management, and editing are done remotely. Shoots are primarily in Rajasthan but we can travel for the right project.',
  },
  {
    q: 'Is there a contract or minimum commitment?',
    a: 'We recommend a 3-month minimum for meaningful results, but we don\'t lock you in. Month-to-month is available with a 15-day notice period.',
  },
]

export default function PricingPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 sm:px-6 text-center">
        <SectionReveal>
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-4">Transparent Pricing</p>
          <h1 className="font-syne font-bold text-4xl sm:text-6xl text-white mb-5">Invest in Your Growth</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="text-text-muted font-inter text-base sm:text-lg max-w-xl mx-auto">
            No hidden fees. No confusion. Just results.
          </p>
        </SectionReveal>
      </section>

      {/* Plans */}
      <section className="pb-24 px-4 sm:px-6 max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {plans.map((p, i) => (
            <SectionReveal key={p.name} delay={i * 0.1}>
              <div className={`glass rounded-2xl p-8 h-full flex flex-col relative ${p.recommended ? 'border border-gold/50 shadow-[0_0_50px_rgba(201,168,76,0.12)]' : ''}`}>
                {p.recommended && (
                  <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-5 py-1.5 bg-gold text-bg text-xs font-bold font-inter rounded-full tracking-wide">
                    RECOMMENDED
                  </div>
                )}

                <div className="mb-6">
                  <h2 className="font-syne font-bold text-white text-2xl mb-2">{p.name}</h2>
                  <div className="flex items-baseline gap-1 mb-2">
                    <span className="font-syne font-bold text-4xl text-gold">{p.price}</span>
                    <span className="text-text-muted text-sm font-inter">{p.period}</span>
                  </div>
                  <p className="text-text-dim text-xs font-inter">{p.desc}</p>
                </div>

                <div className="flex-1 mb-8">
                  <p className="text-xs font-inter text-text-dim uppercase tracking-widest mb-3">Included</p>
                  <ul className="flex flex-col gap-2.5 mb-5">
                    {p.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5 text-sm font-inter text-text-muted">
                        <span className="text-gold mt-0.5 flex-shrink-0">✓</span> {f}
                      </li>
                    ))}
                  </ul>

                  {p.missing.length > 0 && (
                    <>
                      <p className="text-xs font-inter text-text-dim uppercase tracking-widest mb-3 mt-5">Not included</p>
                      <ul className="flex flex-col gap-2.5">
                        {p.missing.map((f) => (
                          <li key={f} className="flex items-start gap-2.5 text-sm font-inter text-text-dim">
                            <span className="mt-0.5 flex-shrink-0">✕</span> {f}
                          </li>
                        ))}
                      </ul>
                    </>
                  )}
                </div>

                <a
                  href="https://wa.me/917742715314"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`block text-center py-3.5 rounded-full text-sm font-bold font-inter transition-all duration-300 ${
                    p.recommended
                      ? 'bg-gold text-bg hover:shadow-[0_0_25px_rgba(201,168,76,0.45)] hover:scale-105'
                      : 'border border-gold/30 text-white hover:border-gold/60 hover:bg-gold/5'
                  }`}
                >
                  {p.cta} →
                </a>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-24 px-4 sm:px-6 bg-surface/40 border-t border-gold/8 pt-20">
        <div className="max-w-3xl mx-auto">
          <SectionReveal className="text-center mb-14">
            <h2 className="font-syne font-bold text-3xl sm:text-4xl text-white">Frequently Asked Questions</h2>
          </SectionReveal>

          <div className="flex flex-col gap-4">
            {faqs.map((faq, i) => (
              <SectionReveal key={i} delay={i * 0.08}>
                <div className="glass glass-hover rounded-2xl p-6">
                  <h3 className="font-syne font-semibold text-white mb-2">{faq.q}</h3>
                  <p className="text-text-muted text-sm font-inter leading-relaxed">{faq.a}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 px-4 sm:px-6">
        <SectionReveal>
          <div className="max-w-3xl mx-auto glass rounded-2xl p-12 text-center border border-gold/20">
            <h3 className="font-syne font-bold text-white text-2xl sm:text-3xl mb-3">Not sure which plan fits?</h3>
            <p className="text-text-muted font-inter text-sm mb-7">Message us on WhatsApp. We&apos;ll ask the right questions and tell you exactly what you need.</p>
            <a
              href="https://wa.me/917742715314"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300"
            >
              Chat with Us →
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
