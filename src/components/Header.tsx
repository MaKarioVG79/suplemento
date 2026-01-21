
import { Link, NavLink } from 'react-router-dom'
import { business } from '@/content'

// Encabezado con navegación; usa el contenido centralizado en content.ts
export function Header() {
  return (
    <header className="header">
      <div className="container" style={{display:'flex', alignItems:'center', justifyContent:'space-between'}}>
        <Link to="/" style={{fontWeight:900, letterSpacing:'0.5px'}}>
          {/* Nombre de marca */}
          {business.name} <span style={{opacity:0.7, fontWeight:500}}>· {business.years} años</span>
        </Link>
        <nav style={{display:'flex', gap:'16px'}}>
          {business.nav.map(item => (
            <NavLink
              key={item.path}
              to={item.path}
              style={({isActive}) => ({
                padding:'8px 12px',
                borderRadius:'999px',
                border: isActive ? '1px solid rgba(255,255,255,0.2)' : '1px solid transparent'
              })}
            >
              {item.label}
            </NavLink>
          ))}
        </nav>
      </div>
    </header>
  )
}
