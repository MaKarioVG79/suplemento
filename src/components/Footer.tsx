
import { business } from '@/content'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container" style={{display:'flex', flexWrap:'wrap', alignItems:'center', justifyContent:'space-between', gap:12}}>
        <div>
          <strong>{business.name}</strong> — {business.tagline}
          <div style={{fontSize:12, opacity:0.7}}>© {new Date().getFullYear()} · Todos los derechos reservados</div>
        </div>
        <div style={{fontSize:14, opacity:0.8}}>
          {business.contact.email} · {business.contact.phone}
        </div>
      </div>
    </footer>
  )
}
