import { supabase, Reel } from '@/lib/supabase'
import SectionReveal from '@/components/SectionReveal'

async function getReels(): Promise<Reel[]> {
  try {
    const { data, error } = await supabase
      .from('reels')
      .select('*')
      .order('created_at', { ascending: false })
    if (error) return []
    return data || []
  } catch {
    return []
  }
}

export const dynamic = 'force-dynamic'

export default async function PortfolioPage() {
  const reels = await getReels()

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-20 px-4 sm:px-6 text-center">
        <SectionReveal>
          <p className="text-gold text-xs font-inter tracking-widest uppercase mb-4">Our Work</p>
          <h1 className="font-syne font-bold text-4xl sm:text-6xl text-white mb-5">Portfolio</h1>
          <div className="w-16 h-[2px] bg-gold mx-auto mb-6" />
          <p className="text-text-muted font-inter text-base sm:text-lg max-w-xl mx-auto">
            Real content. Real results.
          </p>
        </SectionReveal>
      </section>

      {/* Grid */}
      <section className="pb-24 px-4 sm:px-6 max-w-7xl mx-auto">
        {reels.length === 0 ? (
          <SectionReveal>
            <div className="glass rounded-2xl p-16 text-center max-w-lg mx-auto">
              <p className="text-5xl mb-6">🎬</p>
              <h3 className="font-syne font-semibold text-white text-xl mb-3">Portfolio Coming Soon</h3>
              <p className="text-text-muted font-inter text-sm mb-7">
                Follow us on Instagram for our latest work while we set this up.
              </p>
              <a
                href="https://instagram.com/dg._.aryan.39"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 border border-gold/30 text-gold text-sm font-inter rounded-full hover:bg-gold/5 transition-all"
              >
                Follow on Instagram →
              </a>
            </div>
          </SectionReveal>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {reels.map((reel, i) => (
              <SectionReveal key={reel.id} delay={(i % 3) * 0.1}>
                <div className="glass glass-hover rounded-2xl overflow-hidden">
                  <div className="aspect-[9/16] sm:aspect-square relative">
                    <iframe
                      src={`https://www.instagram.com/reel/${extractReelId(reel.url)}/embed/`}
                      className="w-full h-full border-0"
                      allowFullScreen
                      scrolling="no"
                      allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
                    />
                  </div>
                  {reel.title && (
                    <div className="px-4 py-3 border-t border-gold/10">
                      <p className="text-text-muted text-sm font-inter truncate">{reel.title}</p>
                    </div>
                  )}
                </div>
              </SectionReveal>
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="pb-24 px-4 sm:px-6">
        <SectionReveal>
          <div className="max-w-3xl mx-auto glass rounded-2xl p-12 text-center border border-gold/20">
            <h3 className="font-syne font-bold text-white text-2xl sm:text-3xl mb-3">Like What You See?</h3>
            <p className="text-text-muted font-inter text-sm mb-7">
              Let&apos;s create content like this for your brand.
            </p>
            <a
              href="https://wa.me/917742715314"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-8 py-3.5 bg-gold text-bg font-bold font-inter text-sm rounded-full hover:shadow-[0_0_30px_rgba(201,168,76,0.4)] transition-all duration-300"
            >
              Start Your Project →
            </a>
          </div>
        </SectionReveal>
      </section>
    </>
  )
}

function extractReelId(url: string): string {
  const match = url.match(/(?:reel|p)\/([A-Za-z0-9_-]+)/)
  return match ? match[1] : ''
}
