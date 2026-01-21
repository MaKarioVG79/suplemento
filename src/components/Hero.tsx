
import { business } from '@/content'
import { Link } from 'react-router-dom'

// Sección hero reutilizable
export function Hero() {
  return (
    <section style={{padding:'64px 0'}}>
      <div className="container">
        <div className="card" style={{display:'grid', gap:24}}>
          <div>
            <h1 style={{fontSize:38, margin:'0 0 8px 0'}}>{business.hero.title}</h1>
            <p style={{opacity:0.85, maxWidth:680}}>{business.hero.subtitle}</p>
          </div>
          <div style={{display:'flex', gap:12, flexWrap:'wrap'}}>
            <Link className="btn" to={business.hero.primaryCta.href}>{business.hero.primaryCta.label}</Link>
            <Link className="btn btn--ghost" to={business.hero.secondaryCta.href}>{business.hero.secondaryCta.label}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
