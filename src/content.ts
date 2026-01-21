
/**
 * Archivo de contenido/configuración centralizado para reusar la landing
 * en diferentes rubros (suplementos, panadería, restaurante, etc.).
 * Cambiá los valores y la paleta y verás el cambio en toda la app.
 */

export type BusinessType = 'suplementos' | 'panaderia' | 'restaurante' | 'generico';

export const business = {
  type: 'suplementos' as BusinessType,
  name: 'Suplementos Pro',
  years: 15,
  tagline: 'Rendimiento real, nutrición de confianza',
  copy: {
    short: 'Impulsamos tu entrenamiento con productos certificados y asesoría experta.',
    long:
      'Desde hace 15 años acompañamos a atletas y aficionados con suplementos de calidad, controlados y con asesoramiento personalizado. ' +
      'Nuestro enfoque: salud primero, rendimiento sostenido y resultados medibles.'
  },
  // Paletas sugeridas por rubro (podés sobreescribir)
  paletteByType: {
    suplementos: { primary: '#3ddc97', accent: '#00bcd4' },
    panaderia:  { primary: '#f59e0b', accent: '#f97316' },
    restaurante:{ primary: '#ef4444', accent: '#14b8a6' },
    generico:   { primary: '#6366f1', accent: '#22d3ee' },
  },
  nav: [
    { label: 'Inicio', path: '/' },
    { label: 'Productos', path: '/productos' },
    { label: 'Contacto', path: '/contacto' },
  ],
  hero: {
    title: 'Suplementos certificados para tu mejor versión',
    subtitle: 'Proteínas, aminoácidos, vitaminas y más, con asesoría profesional.',
    primaryCta: { label: 'Ver Catálogo', href: '/productos' },
    secondaryCta: { label: 'Hablar con un asesor', href: '/contacto' }
  },
  features: [
    { title: 'Calidad comprobada', text: 'Marcas líderes, lotes auditados y trazabilidad.' },
    { title: 'Plan a medida', text: 'Te guiamos según tu objetivo y condición.' },
    { title: 'Entrega rápida', text: 'Envíos en 24-48h en zona urbana.' },
  ],
  testimonials: [
    { name: 'Lucía G.', role: 'Corredora amateur', text: 'Noté la diferencia en 4 semanas. Acompañamiento serio y productos confiables.' },
    { name: 'Bruno S.', role: 'CrossFit', text: 'La asesoría marcó la diferencia. Mejor recuperación y energía.' },
  ],
  contact: {
    phone: '+54 11 5555 5555',
    email: 'hola@suplementospro.com',
    address: 'Av. Rendimiento 123, CABA',
    mapEmbed: 'https://maps.google.com' // Placeholder
  },
  // Sección CTA final
  cta: {
    title: '¿Listo para subir de nivel?',
    subtitle: 'Escribinos y armamos tu plan de suplementos.',
    action: { label: 'Contactar', href: '/contacto' }
  }
} as const;

// Helper para inyectar colores por tipo de negocio
export function applyPalette() {
  const palette = business.paletteByType[business.type] ?? business.paletteByType['generico'];
  const root = document.documentElement;
  root.style.setProperty('--primary', palette.primary);
  root.style.setProperty('--accent', palette.accent);
}
