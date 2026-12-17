'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, type FocusEvent } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useSpring, useTransform } from 'framer-motion'
import { ArrowDown, ArrowRight, ArrowUpRight, ChevronLeft, ChevronRight, Menu, X } from 'lucide-react'


const slides = [
  { image: '/images/hero/slide-1.png', eyebrow: 'IDEAS QUE SE VUELVEN MARCA', title: 'Diseño gráfico y desarrollo web a medida', description: 'Creamos identidades visuales y experiencias digitales que hacen que tu marca se sienta imposible de ignorar.', category: 'DISEÑO + DIGITAL' },
  { image: '/images/hero/slide-2.png', eyebrow: 'PRESENCIA QUE SE NOTA', title: 'Gigantografía de alto impacto visual', description: 'Impresión de gran formato pensada para captar miradas, comunicar con claridad y dejar huella.', category: 'IMPRESIÓN GRAN FORMATO' },
  { image: '/images/hero/slide-3.png', eyebrow: 'HECHO PARA LLEVAR', title: 'Estampado textil y DTF de alta precisión', description: 'Prendas personalizadas con acabados nítidos, color vibrante y calidad que resiste el uso diario.', category: 'ESTAMPADO + DTF' },
]

const services = [
  { id: '01', title: 'Diseño gráfico', text: 'Una identidad visual coherente, reconocible y lista para crecer contigo.', tags: 'Branding · Logos · Piezas gráficas', image: '/images/hero/slide-1.png' },
  { id: '02', title: 'Diseño web', text: 'Sitios rápidos y adaptables que convierten visitas en conversaciones.', tags: 'Web · Landing pages · Catálogos', image: '/images/hero/slide-1.png' },
  { id: '03', title: 'Gigantografía', text: 'Ideas a gran escala, impresas con precisión para destacar de lejos.', tags: 'Lonas · Viniles · Rollers', image: '/images/hero/slide-2.png' },
  { id: '04', title: 'Estampado & DTF', text: 'Diseños y prendas personalizadas con color y detalle que perduran.', tags: 'DTF · Textil · Merchandising', image: '/images/hero/slide-3.png' },
]

const wa = 'https://wa.me/519681088366?text=Hola%20Master%20Desing%20Innova,%20quiero%20cotizar%20un%20servicio.'

function Header() {
  const [open, setOpen] = useState(false)
  const links = [['Servicios', '#servicios'], ['Nosotros', '#nosotros'], ['Proyectos', '#proyectos'], ['Contacto', '#contacto']]
  return <header className="site-header">
    <a href="#inicio" className="brand" aria-label="Master Desing Innova, inicio"><span className="brand-mark">MDI</span><span className="brand-name">MASTER DESING <b>INNOVA</b></span></a>
    <nav className={`nav-links ${open ? 'nav-open' : ''}`} aria-label="Navegación principal">
      {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
      <a className="nav-cta" href={wa} target="_blank" rel="noreferrer">Cotiza tu idea <ArrowUpRight size={15} /></a>
    </nav>
    <button className="menu-toggle" onClick={() => setOpen(!open)} aria-label={open ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
  </header>
}

function HeroSlider() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const reduceMotion = useReducedMotion()
  const heroRef = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: heroRef, offset: ['start start', 'end start'] })
  const imageY = useTransform(scrollYProgress, [0, 1], [0, 115])
  const smoothY = useSpring(imageY, { stiffness: 90, damping: 28, mass: 0.35 })

  useEffect(() => {
    if (paused || reduceMotion) return
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setDirection(1)
        setActive((value) => (value + 1) % slides.length)
      }
    }, 6200)
    return () => window.clearInterval(timer)
  }, [paused, reduceMotion])

  const change = (step: number) => {
    setDirection(step)
    setActive((value) => (value + step + slides.length) % slides.length)
  }
  const select = (index: number) => {
    if (index === active) return
    setDirection((index - active + slides.length) % slides.length === 1 ? 1 : -1)
    setActive(index)
  }
  const slide = slides[active]
  const leaveWithKeyboard = (event: FocusEvent<HTMLElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false)
  }

  return <section id="inicio" ref={heroRef} className="hero" onMouseEnter={() => setPaused(true)} onMouseLeave={(event) => setPaused(event.currentTarget.contains(document.activeElement))} onFocusCapture={() => setPaused(true)} onBlurCapture={leaveWithKeyboard} aria-roledescription="carrusel" aria-label="Servicios destacados">
    <div className="hero-images" aria-hidden="true">
      <AnimatePresence initial={false} custom={direction}>
        <motion.div key={slide.image} custom={direction} className="hero-image" initial={{ clipPath: direction > 0 ? 'inset(0 0 0 100%)' : 'inset(0 100% 0 0)', scale: 1.08 }} animate={{ clipPath: 'inset(0 0 0 0%)', scale: 1 }} exit={{ clipPath: direction > 0 ? 'inset(0 100% 0 0)' : 'inset(0 0 0 100%)', scale: 1.04 }} transition={{ duration: reduceMotion ? 0 : 1.05, ease: [0.76, 0, 0.24, 1] }} style={{ y: reduceMotion ? 0 : smoothY }}>
          <Image src={slide.image} alt="" fill priority={active === 0} sizes="100vw" className="hero-photo" />
        </motion.div>
      </AnimatePresence>
      <div className="hero-shade" />
    </div>
    <div className="hero-content">
      <AnimatePresence mode="wait">
        <motion.div key={slide.title} className="hero-copy" initial={{ opacity: 0, y: 22 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} transition={{ duration: reduceMotion ? 0 : 0.5 }}>
          <span className="eyebrow hero-eyebrow"><i /> {slide.eyebrow}</span>
          <h1>{slide.title}</h1>
          <p>{slide.description}</p>
          <div className="hero-actions"><a className="button button-accent" href="#servicios">Explorar servicios <ArrowRight size={17} /></a><a className="button button-ghost" href={wa} target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/whatsapp/light.svg" alt="" width="18" height="18" /> Cotizar por WhatsApp</a></div>
        </motion.div>
      </AnimatePresence>
      <div className="hero-bottom"><span className="hero-current">0{active + 1}<i />0{slides.length}</span><span className="hero-category">{slide.category}</span><div className="slide-controls"><button onClick={() => change(-1)} aria-label="Diapositiva anterior"><ChevronLeft /></button><div className="slide-dots" aria-label="Elegir diapositiva">{slides.map((item, index) => <button key={item.category} aria-label={`Ir a diapositiva ${index + 1}`} aria-current={active === index ? 'true' : undefined} onClick={() => select(index)} className={active === index ? 'active' : ''} />)}</div><button onClick={() => change(1)} aria-label="Siguiente diapositiva"><ChevronRight /></button></div><div className="slide-progress" aria-hidden="true"><motion.span key={`${active}-${paused}`} initial={{ scaleX: paused ? 0 : 0 }} animate={{ scaleX: paused ? 0 : 1 }} transition={{ duration: paused || reduceMotion ? 0 : 6.2, ease: 'linear' }} /></div></div>
    </div>
    <a className="scroll-cue" href="#servicios"><span>DESLIZA PARA DESCUBRIR</span><ArrowDown size={14} /></a>
    <div className="hero-side-note">LIMA · PERÚ <span>—</span> CREATIVIDAD SIN LÍMITES</div>
  </section>
}

function ServiceGrid() {
  return <section className="section services-section" id="servicios">
    <div className="section-heading"><div><span className="eyebrow"><i /> LO QUE HACEMOS</span><h2>Creatividad que<br /><em>conecta y transforma.</em></h2></div><p>Un solo equipo para darle forma a tus ideas, desde el primer boceto hasta el resultado final.</p></div>
    <div className="service-grid">{services.map((service) => <a className="service-card" key={service.id} href={`${wa}%20Me%20interesa%20${encodeURIComponent(service.title)}`} target="_blank" rel="noreferrer"><div className="service-image"><Image src={service.image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" /><span className="service-number">{service.id} / 04</span><span className="service-arrow"><ArrowUpRight size={19} /></span></div><div className="service-copy"><h3>{service.title}</h3><p>{service.text}</p><span>{service.tags}</span></div></a>)}</div>
  </section>
}

function AboutStrip() {
  return <section className="about-strip" id="nosotros"><div className="about-image"><Image src="/images/hero/slide-2.png" alt="Equipo de impresión trabajando en un proyecto de gran formato" fill sizes="(max-width: 700px) 100vw, 50vw" /></div><div className="about-copy"><span className="eyebrow"><i /> IDEAS CON INTENCIÓN</span><h2>Diseñamos para que tu marca <em>deje huella.</em></h2><p>En Master Desing Innova unimos estrategia, diseño y producción para ayudar a marcas y emprendedores a presentarse con confianza en cada espacio.</p><a href="#contacto" className="text-link">Conoce nuestro enfoque <ArrowRight size={16} /></a><div className="about-stats"><div><strong>4</strong><span>especialidades</span></div><div><strong>1</strong><span>equipo para tus ideas</span></div></div></div></section>
}

function WorkSection() {
  const [filter, setFilter] = useState('Todos')
  const filters = ['Todos', 'Diseño gráfico', 'Diseño web', 'Gigantografía', 'Estampado & DTF']
  const projects = [
    { title: 'Identidad con carácter', category: 'Diseño gráfico', image: '/images/hero/slide-1.png', type: 'BRANDING' },
    { title: 'Una marca a gran escala', category: 'Gigantografía', image: '/images/hero/slide-2.png', type: 'GRAN FORMATO' },
    { title: 'Texturas que se llevan', category: 'Estampado & DTF', image: '/images/hero/slide-3.png', type: 'DTF TEXTIL' },
  ]
  const visible = filter === 'Todos' ? projects : projects.filter((project) => project.category === filter)
  return <section className="section work-section" id="proyectos"><div className="section-heading"><div><span className="eyebrow"><i /> HECHO CON PROPÓSITO</span><h2>Ideas que toman<br /><em>forma.</em></h2></div><p>Cada proyecto es una oportunidad para crear algo único, útil y hecho a tu medida.</p></div><div className="filter-row" aria-label="Filtrar proyectos">{filters.map((item) => <button key={item} className={filter === item ? 'filter-active' : ''} onClick={() => setFilter(item)}>{item}</button>)}</div><div className="work-grid">{visible.map((project) => <article className="work-card" key={project.title}><div className="work-image"><Image src={project.image} alt={`Proyecto de ${project.category}`} fill sizes="(max-width: 700px) 100vw, 50vw" /><span>{project.type}</span></div><div className="work-meta"><div><h3>{project.title}</h3><p>{project.category}</p></div><a href={wa} target="_blank" rel="noreferrer" aria-label={`Cotizar un proyecto similar a ${project.title}`}><ArrowUpRight /></a></div></article>)}</div></section>
}

function ContactSection() {
  return <section className="contact-section" id="contacto"><div><span className="eyebrow"><i /> TU PRÓXIMA GRAN IDEA EMPIEZA AQUÍ</span><h2>¿Lo hacemos<br /><em>realidad?</em></h2><p>Cuéntanos lo que tienes en mente. Nos encantará ayudarte a hacerlo posible.</p><a className="button button-light" href={wa} target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/whatsapp/default.svg" alt="" width="18" height="18" /> Hablemos por WhatsApp</a></div><div className="contact-mark" aria-hidden="true">MDI<span>CREAMOS<br />LO QUE IMAGINAS</span></div></section>
}

function FAQAssistant() {
  const [open, setOpen] = useState(false)
  const [answer, setAnswer] = useState('')
  const questions = [
    ['Diseño gráfico', 'Diseñamos identidades visuales, logotipos, vectorización y artes finales listos para producción. Cuéntanos tu idea y te orientamos con tiempos y entregables.'],
    ['Diseño web', 'Creamos páginas corporativas, catálogos y tiendas online optimizadas para móvil, rendimiento y SEO.'],
    ['Gigantografía', 'Producimos lonas, viniles, rollers y piezas de gran formato. Revisamos tu archivo y te recomendamos la resolución e instalación ideal.'],
    ['Estampado y DTF', 'Personalizamos prendas y transfers DTF con acabados durables. Escríbenos para revisar cantidades, tipo de tela y opciones de entrega.'],
  ]
  const advisorPhoto = () => <Image src="/images/assistant-advisor.png" alt="" fill sizes="42px" />

  return <div className="assistant-wrap">
    <a className="whatsapp-float" href={wa} target="_blank" rel="noreferrer" aria-label="Cotizar por WhatsApp">
      <img src="https://thesvg.org/icons/whatsapp/light.svg" alt="" width="27" height="27" />
      <span className="whatsapp-tooltip">¿Necesitas ayuda? Escríbenos</span>
    </a>
    <div className="faq-widget">
      {open && <div className="faq-panel" role="dialog" aria-label="Asesora virtual">
        <div className="faq-head">
          <span className="advisor-avatar">{advisorPhoto()}</span>
          <div><strong>Asesora MDI</strong><span><i /> En línea</span></div>
          <button onClick={() => { setOpen(false); setAnswer('') }} aria-label="Cerrar asistente"><X size={17} /></button>
        </div>
        <div className="faq-body">
          <p>{answer ? '¡Claro! ' + answer : '¡Hola! Soy tu asesora virtual. ¿En qué servicio te gustaría recibir orientación?'}</p>
          {answer ? <button className="faq-question" onClick={() => setAnswer('')}>← Ver temas</button> : questions.map(([topic, response]) => <button className="faq-question" key={topic} onClick={() => setAnswer(response)}>{topic}<ArrowRight size={14} /></button>)}
          <a className="faq-whatsapp" href={wa} target="_blank" rel="noreferrer"><img src="https://thesvg.org/icons/whatsapp/light.svg" alt="" width="16" height="16" /> Consultar por WhatsApp</a>
        </div>
      </div>}
      <button className="faq-launcher" onClick={() => setOpen(!open)} aria-expanded={open} aria-label={open ? 'Cerrar asistente virtual' : 'Abrir asistente virtual'}>
        {open ? <X /> : <span className="advisor-avatar">{advisorPhoto()}</span>}
        <span className="online-dot" />
      </button>
    </div>
  </div>
}

function Footer() {
  return <footer className="footer"><a href="#inicio" className="brand"><span className="brand-mark">MDI</span><span className="brand-name">MASTER DESING <b>INNOVA</b></span></a><span>Diseño que mueve ideas.</span><div><a href="mailto:contacto@masterdesinginnova.com">contacto@masterdesinginnova.com</a><a href="https://www.instagram.com/" target="_blank" rel="noreferrer" aria-label="Instagram de Master Desing Innova">Instagram ↗</a></div><small>© {new Date().getFullYear()} Master Desing Innova. Todos los derechos reservados.</small></footer>
}

export function SiteHome() {
  return <main><Header /><HeroSlider /><ServiceGrid /><AboutStrip /><WorkSection /><ContactSection /><Footer /><FAQAssistant /></main>
}
