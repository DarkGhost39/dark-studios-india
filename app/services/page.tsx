import SectionReveal from '@/components/SectionReveal'

const services = [
  {
    icon: '📱',
    title: 'Social Media Marketing',
    desc: 'We design and execute targeted campaigns that reach your exact audience — driving real engagement, not just vanity metrics.',
    includes: [
      'Audience research & persona building',
      'Platform-specific content strategy',
      'Paid ad campaign guidance',
      'Monthly performance reports',
      'Hashtag and keyword strategy',
    ],
  },
  {
    icon: '🎯',
    title: 'Social Media Management',
    desc: 'Full ownership of your social pages. We handle everything — strategy, content creation, scheduling, and consistent posting.',
    includes: [
      'Content calendar planning',
      'Consistent posting schedule',
      'Branded post creation (images + Reels)',
      'Story creation and management',
      'Monthly growth analysis',
    ],
  },
  {
    icon: '💬',
    title: 'Social Media Handling',
    desc: 'We manage your community in real time — DMs, comments, mentions — keeping your brand responsive and professional.',
    includes: [
      'DM and inquiry management',
      'Comment moderation and replies',
      'Audience engagement strategies',
      'Crisis response management',
      'Brand voice consistency',
    ],
  },
  {
    icon: '🎥',
    title: 'Video Shooting',
    desc: 'Professional on-location video shoots with cinema-grade equipment. We capture your brand story with clarity and purpose.',
    includes: [
      'On-location shoot coordination',
      'Professional lighting & equipment',
      'Brand and product videography',
      'Interview and testimonial shoots',
      'Raw footage delivery',
    ],
  },
  {
    icon: '📸',
    title: 'Photo Shoots',
    desc: 'Scroll-stopping product photography, brand portraits, and editorial shoots that elevate how your business looks online.',
    includes: [
      'Product photography',
      'Brand and lifestyle portraits',
      'Edited, high-res image delivery',
      'Multiple looks and setups',
      'Usage rights for all platforms',
    ],
  },
  {
    icon: '🎬',
    title: 'Cinematic Video Production',
    desc: 'High-quality brand films and storytelling videos that make your audience feel something — and remember you.',
    includes: [
      'Full brand film production',
      'Scriptwriting and storyboarding',
      'Professional voiceover sourcing',
      'Color grading and sound design',
      'Platform-optimized delivery (YouTube, Instagram, etc.)',
    ],
  },
  {
    icon: '✂️',
    title: 'Post Production & Editing',
    desc: 'From raw footage to viral Reels. We edit with pace, precision, and platform knowledge built in.',
    includes: [
      'Reels and short-form editing',
      'YouTube long-form editing',
      'Color correction and grading',
      'Motion graphics and text overlays',
      'Subtitles and captions',
    ],
  },
  {
    icon: '📈',
    title: 'Platform Growth Strategy',
    desc: 'A custom growth roadmap for your Instagram, Facebook, or YouTube. We analyze what\'s working and build a system around it.',
    includes: [
      'Competitor and market analysis',
      'Profile and bio optimization',
      'Content pillars and posting frequency',
      'Algorithm-aligned content planning',
      'Monthly strategy reviews',
    ],
  },
]

export default function ServicesPage() {
  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 sm:px-6 text-center">
        <SectionReveal>
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-4">What We Offer</p>
          <h1 className="font-syne font-bold text-4xl sm:text-6xl text-white mb-5">Our Services</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="text-text-muted font-inter text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
            From strategy to shoot to screen — we cover every layer of your digital presence so you don&apos;t have to.
          </p>
        </SectionReveal>
      </section>

      {/* Services list */}
      <section className="pb-24 px-4 sm:px-6 max-w-5xl mx-auto">
        <div className="flex flex-col gap-8">
          {services.map((s, i) => (
            <SectionReveal key={s.title} delay={0.05}>
              <div className={`glass glass-hover rounded-2xl p-7 sm:p-10 flex flex-col ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} gap-8 items-start`}>
                <div className="flex-shrink-0 w-16 h-16 rounded-2xl bg-gold/10 border border-gold/20 flex items-center justify-center text-3xl">
                  {s.icon}
                </div>
                <div className="flex-1">
                  <h2 className="font-syne font-bold text-white text-2xl mb-3">{s.title}</h2>
                  <p className="text-text-muted font-inter text-sm leading-relaxed mb-5">{s.desc}</p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {s.includes.map((item) => (
                      <li key={item} className="flex items-center gap-2 text-sm font-inter text-text-muted">
                        <span className="text-gold text-xs">◆</span> {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </SectionReveal>
          ))}
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-24 px-4 sm:px-6">
        <SectionReveal>
          <div className="max-w-3xl mx-auto glass rounded-2xl p-10 text-center border border-gold/20">
            <h3 className="font-syne font-bold text-white text-2xl sm:text-3xl mb-3">Want a Custom Package?</h3>
            <p className="text-text-muted font-inter text-sm mb-7">Tell us what you need. We&apos;ll put together the right combination for your goals and budget.</p>
            <a
              href="https://wa.me/917742715314"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300"
            >
              Let&apos;s Talk →
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
