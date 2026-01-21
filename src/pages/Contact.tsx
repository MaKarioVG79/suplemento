
import { business } from '@/content'

// Página de contacto/sobre nosotros con formulario básico
export default function Contact() {
  return (
    <main className="container" style={{padding:'32px 0'}}>
      <h1 style={{marginTop:0}}>Contacto</h1>
      <p style={{opacity:0.85, maxWidth:800}}>
        {business.copy.short} <br/>
        Escribinos para armar tu plan personalizado.
      </p>
      <div className="card" style={{display:'grid', gap:12}}>
        <label>
          Nombre
          <input style={inputStyle} type="text" placeholder="Tu nombre" />
        </label>
        <label>
          Email
          <input style={inputStyle} type="email" placeholder="tu@email.com" />
        </label>
        <label>
          Mensaje
          <textarea style={{...inputStyle, minHeight:100}} placeholder="Contanos tu objetivo"></textarea>
        </label>
        <button className="btn" onClick={() => alert('¡Gracias! Te responderemos a la brevedad.')}>Enviar</button>
      </div>

      <div style={{marginTop:24}}>
        <h3>Datos de contacto</h3>
        <div style={{opacity:0.85}}>
          Tel: {business.contact.phone} · Email: {business.contact.email} <br/>
          Dirección: {business.contact.address}
        </div>
      </div>
    </main>
  )
}

const inputStyle: React.CSSProperties = {
  width: '100%',
  marginTop: 6,
  padding: '10px 12px',
  borderRadius: 12,
  border: '1px solid rgba(255,255,255,0.2)',
  background: 'rgba(255,255,255,0.02)',
  color: 'inherit',
  outline: 'none'
}
