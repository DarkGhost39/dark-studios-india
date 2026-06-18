import { supabase, TeamMember } from '@/lib/supabase'
import SectionReveal from '@/components/SectionReveal'
import Image from 'next/image'

async function getTeam(): Promise<TeamMember[]> {
  try {
    const { data, error } = await supabase
      .from('team_members')
      .select('*')
      .order('display_order', { ascending: true })
    if (error) return []
    return data || []
  } catch {
    return []
  }
}

export const dynamic = 'force-dynamic'

export default async function AboutPage() {
  const team = await getTeam()

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 sm:px-6 text-center">
        <SectionReveal>
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-4">Who We Are</p>
          <h1 className="font-syne font-bold text-4xl sm:text-6xl text-white mb-5">About Dark Studios India</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
        </SectionReveal>
      </section>

      {/* Story */}
      <section className="pb-24 px-4 sm:px-6 max-w-4xl mx-auto">
        <SectionReveal>
          <div className="glass rounded-2xl p-10 sm:p-14">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-5">Our Story</p>
            <p className="text-white font-inter text-base sm:text-lg leading-relaxed">
              Dark Studios India was born from a simple idea — that every local business, creator, and brand deserves a powerful digital presence.
            </p>
            <p className="text-text-muted font-inter text-base leading-relaxed mt-5">
              We started in Rajasthan with a mission to help businesses across Sikar, Chirawa, Jhunjhunu, Pilani, Surajgarh, and beyond turn online attention into real offline customers. We&apos;ve since grown into a full-service creative agency that handles everything from social media strategy to cinematic video production.
            </p>
            <p className="text-text-muted font-inter text-base leading-relaxed mt-4">
              Every brand we work with gets the same thing: honest strategy, consistent execution, and content that actually drives results. No filler. No fluff. Just work that earns its place in your audience&apos;s feed.
            </p>
          </div>
        </SectionReveal>
      </section>

      {/* Founder */}
      <section className="pb-24 px-4 sm:px-6 bg-surface/40 border-y border-gold/8 py-20">
        <div className="max-w-4xl mx-auto">
          <SectionReveal className="text-center mb-14">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">The Founder</p>
            <h2 className="font-syne font-bold text-3xl sm:text-4xl text-white">The Person Behind It All</h2>
          </SectionReveal>

          <SectionReveal>
            <div className="glass rounded-2xl p-8 sm:p-12 flex flex-col sm:flex-row items-center sm:items-start gap-8">
              {/* Avatar */}
              <div className="flex-shrink-0 w-28 h-28 rounded-2xl bg-gold/10 border border-gold/25 flex items-center justify-center overflow-hidden">
                <span className="font-syne font-bold text-3xl text-gold">DG</span>
              </div>

              <div>
                <h3 className="font-syne font-bold text-white text-2xl mb-1">DG Aryan</h3>
                <p className="text-gold text-sm font-inter mb-5">Founder & Creative Director</p>
                <p className="text-text-muted font-inter text-sm leading-relaxed">
                  DG Aryan is a creative strategist, content producer, and digital growth expert. With hands-on experience in video production, social media management, and brand building, he founded Dark Studios India to bring agency-level execution to businesses that deserve better.
                </p>
                <p className="text-text-muted font-inter text-sm leading-relaxed mt-3">
                  His approach is simple: understand the business first, then build a content strategy that makes the audience act. Not just scroll — act.
                </p>
                <div className="flex gap-4 mt-6">
                  <a href="https://instagram.com/dg._.aryan.39" target="_blank" rel="noopener noreferrer" className="text-text-dim hover:text-gold transition-colors text-sm font-inter">
                    Instagram ↗
                  </a>
                  <a href="https://wa.me/917742715314" target="_blank" rel="noopener noreferrer" className="text-text-dim hover:text-gold transition-colors text-sm font-inter">
                    WhatsApp ↗
                  </a>
                </div>
              </div>
            </div>
          </SectionReveal>
        </div>
      </section>

      {/* Team */}
      <section className="py-24 px-4 sm:px-6">
        <div className="max-w-5xl mx-auto">
          <SectionReveal className="text-center mb-14">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-3">The Crew</p>
            <h2 className="font-syne font-bold text-3xl sm:text-4xl text-white">Our Team</h2>
          </SectionReveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Always show founder first */}
            <SectionReveal delay={0}>
              <div className="glass glass-hover rounded-2xl p-7 text-center">
                <div className="w-20 h-20 rounded-full bg-gold/10 border border-gold/25 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                  <span className="font-syne font-bold text-2xl text-gold">DG</span>
                </div>
                <h3 className="font-syne font-semibold text-white text-lg mb-1">DG Aryan</h3>
                <p className="text-gold text-xs font-inter">Founder & Creative Director</p>
              </div>
            </SectionReveal>

            {team.map((member, i) => (
              <SectionReveal key={member.id} delay={(i + 1) * 0.1}>
                <div className="glass glass-hover rounded-2xl p-7 text-center">
                  <div className="w-20 h-20 rounded-full bg-surface border border-gold/20 flex items-center justify-center mx-auto mb-4 overflow-hidden">
                    {member.photo_url ? (
                      <Image
                        src={member.photo_url}
                        alt={member.name}
                        width={80}
                        height={80}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <span className="font-syne font-bold text-2xl text-gold">
                        {member.name.charAt(0).toUpperCase()}
                      </span>
                    )}
                  </div>
                  <h3 className="font-syne font-semibold text-white text-lg mb-1">{member.name}</h3>
                  <p className="text-gold text-xs font-inter">{member.role}</p>
                </div>
              </SectionReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="pb-24 px-4 sm:px-6">
        <SectionReveal>
          <div className="max-w-3xl mx-auto glass rounded-2xl p-12 sm:p-16 text-center border border-gold/20">
            <p className="text-gold text-xs font-inter tracking-widest uppercase mb-5">Our Mission</p>
            <h2 className="font-syne font-bold text-2xl sm:text-4xl text-white leading-snug">
              &ldquo;We don&apos;t just manage pages.<br />
              <span className="text-gold">We build legacies.</span>&rdquo;
            </h2>
            <div className="mt-8">
              <a
                href="https://wa.me/917742715314"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300"
              >
                Work With Us →
              </a>
            </div>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}
