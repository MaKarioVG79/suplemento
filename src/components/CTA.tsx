
import { Link } from 'react-router-dom'
import { business } from '@/content'

// Llamado a la acción final
export function CTA() {
  return (
    <section style={{padding:'24px 0 64px'}}>
      <div className="container">
        <div className="card" style={{textAlign:'center'}}>
          <h2 style={{marginTop:0}}>{business.cta.title}</h2>
          <p style={{opacity:0.85}}>{business.cta.subtitle}</p>
          <div style={{marginTop:12}}>
            <Link className="btn" to={business.cta.action.href}>{business.cta.action.label}</Link>
          </div>
        </div>
      </div>
    </section>
  )
}
