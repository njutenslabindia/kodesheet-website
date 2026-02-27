import Link from 'next/link'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { GlowOrb } from '@/components/effects/GlowOrb'
import { GridBackground } from '@/components/effects/GridBackground'
import { GradientText } from '@/components/ui/GradientText'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-40 pb-32 overflow-hidden">
      {/* Background effects — max 1 GlowOrb */}
      <GlowOrb
        color="accent"
        size="xl"
        className="-top-32 left-1/2 -translate-x-1/2"
        opacity={20}
      />
      <GridBackground />

      <div className="relative max-w-6xl mx-auto px-6 w-full">
        <div className="max-w-4xl mx-auto text-center">
          {/* Eyebrow badge */}
          <div className="flex justify-center mb-8">
            <Badge variant="accent" className="text-body-sm px-4 py-2">
              🚀 New workshops added every month
            </Badge>
          </div>

          {/* H1 */}
          <h1 className="text-display-xl font-black text-brand-text text-balance leading-[1.05]">
            Learn to Code.{' '}
            <GradientText>Ship Real Things.</GradientText>
          </h1>

          {/* Subtitle */}
          <p className="mt-6 text-body-xl text-brand-muted max-w-xl mx-auto leading-relaxed">
            Self-paced courses and live workshops built for developers who want to go beyond tutorials and actually ship products.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center mt-10">
            <Link href="/courses">
              <Button variant="gradient" size="lg" className="w-full sm:w-auto">
                Browse Courses
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                </svg>
              </Button>
            </Link>
            <Link href="/workshops">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                See Live Workshops
              </Button>
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-16 flex flex-wrap justify-center gap-8 text-brand-muted">
            <div className="flex items-center gap-2">
              <span className="text-display-sm font-bold text-brand-text">50K+</span>
              <span className="text-body-sm">students</span>
            </div>
            <div className="w-px h-8 bg-brand-border" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-display-sm font-bold text-brand-text">40+</span>
              <span className="text-body-sm">courses</span>
            </div>
            <div className="w-px h-8 bg-brand-border" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="text-display-sm font-bold text-brand-text">4.9</span>
              <svg className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20" aria-hidden="true">
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
              <span className="text-body-sm">avg rating</span>
            </div>
          </div>
        </div>

        {/* Floating UI mockup */}
        <div className="mt-20 relative max-w-3xl mx-auto animate-float">
          <div className="bg-brand-surface/80 backdrop-blur-sm border border-brand-border rounded-2xl overflow-hidden shadow-card">
            {/* Window chrome */}
            <div className="flex items-center gap-2 px-4 py-3 border-b border-brand-border bg-brand-bg/50">
              <div className="flex gap-1.5" aria-hidden="true">
                <div className="w-3 h-3 rounded-full bg-red-400/60" />
                <div className="w-3 h-3 rounded-full bg-yellow-400/60" />
                <div className="w-3 h-3 rounded-full bg-green-400/60" />
              </div>
              <div className="flex-1 flex justify-center">
                <div className="bg-brand-border/50 rounded-md px-4 py-1 text-label-sm text-brand-muted/60 w-48 text-center">
                  kodesheet.com/learn
                </div>
              </div>
            </div>

            {/* Code preview */}
            <div className="p-6 font-mono text-body-sm">
              <div className="space-y-1">
                <p><span className="text-brand-highlight">import</span> <span className="text-brand-text">&#123; useState, useEffect &#125;</span> <span className="text-brand-highlight">from</span> <span className="text-green-400">&apos;react&apos;</span></p>
                <p className="mt-3"><span className="text-brand-accent">function</span> <span className="text-yellow-300">ProductList</span><span className="text-brand-text">()</span> <span className="text-brand-text">&#123;</span></p>
                <p className="pl-4"><span className="text-brand-accent">const</span> [products, setProducts] = <span className="text-yellow-300">useState</span>([]);</p>
                <p className="pl-4 mt-2"><span className="text-brand-accent">useEffect</span>(async () =&gt; &#123;</p>
                <p className="pl-8"><span className="text-brand-accent">const</span> data = <span className="text-brand-highlight">await</span> <span className="text-yellow-300">fetch</span>(<span className="text-green-400">&apos;/api/products&apos;</span>);</p>
                <p className="pl-8"><span className="text-yellow-300">setProducts</span>(<span className="text-brand-highlight">await</span> data.<span className="text-yellow-300">json</span>());</p>
                <p className="pl-4">&#125;, []);</p>
                <p className="pl-4 mt-2"><span className="text-brand-accent">return</span> &lt;<span className="text-brand-accent">ProductGrid</span> items=&#123;products&#125; /&gt;;</p>
                <p>&#125;</p>
              </div>
            </div>
          </div>

          {/* Floating info cards */}
          <div className="absolute -left-6 top-12 bg-brand-surface border border-brand-border rounded-xl p-4 shadow-card hidden md:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-accent/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-brand-accent" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4.5 12.75l6 6 9-13.5" />
                </svg>
              </div>
              <div>
                <p className="text-body-sm font-semibold text-brand-text">Lesson Complete</p>
                <p className="text-label-sm text-brand-muted">React Hooks — 45 min</p>
              </div>
            </div>
          </div>

          <div className="absolute -right-6 bottom-8 bg-brand-surface border border-brand-border rounded-xl p-4 shadow-card hidden md:block">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-brand-highlight/20 flex items-center justify-center">
                <svg className="w-5 h-5 text-brand-highlight" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z" />
                </svg>
              </div>
              <div>
                <p className="text-body-sm font-semibold text-brand-text">1,284 enrolled</p>
                <p className="text-label-sm text-brand-muted">this week</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
