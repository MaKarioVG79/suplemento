
type Props = {
  name: string
  role?: string
  text: string
}

// Tarjeta de testimonio simple
export function TestimonialCard({ name, role, text }: Props) {
  return (
    <div className="card">
      <p style={{fontStyle:'italic', opacity:0.95}}>"{text}"</p>
      <div style={{marginTop:12, opacity:0.8}}>
        — <strong>{name}</strong>{role ? ` · ${role}` : ''}
      </div>
    </div>
  )
}
