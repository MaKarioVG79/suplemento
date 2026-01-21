
import { business } from '@/content'

// Grilla de características/beneficios
export function FeatureGrid() {
  return (
    <section className="container" style={{padding:'12px 0 8px'}}>
      <div className="grid grid-3">
        {business.features.map((f, i) => (
          <div className="card" key={i}>
            <h3 style={{marginTop:0}}>{f.title}</h3>
            <p style={{opacity:0.85}}>{f.text}</p>
          </div>
        ))}
      </div>
    </section>
  )
}
