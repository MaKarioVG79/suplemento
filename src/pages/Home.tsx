
import { Hero } from '@/components/Hero'
import { FeatureGrid } from '@/components/FeatureGrid'
import { TestimonialCard } from '@/components/TestimonialCard'
import { business } from '@/content'
import { CTA } from '@/components/CTA'

// Página de inicio: hero, beneficios, testimonios, CTA
export default function Home() {
  return (
    <main>
      <Hero />
      <FeatureGrid />
      <section className="container" style={{padding:'12px 0'}}>
        <div className="grid grid-3">
          {business.testimonials.map((t, i) => (
            <TestimonialCard key={i} name={t.name} role={t.role} text={t.text} />
          ))}
        </div>
      </section>
      <CTA />
    </main>
  )
}
