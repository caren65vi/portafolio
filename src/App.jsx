import { useEffect, useState } from 'react'

/* ───────────────────────── Datos (edítalos aquí) ───────────────────────── */

const CONTACTO = {
  email: 'vivianaramon10@gmail.com',
  telefono: '+57 322 935 1700',
  whatsapp: 'https://wa.me/573229351700',
  github: 'https://github.com/caren65vi',
  linkedin: 'https://www.linkedin.com/in/viviana-gomez-55b0a6210',
}

const PROYECTOS = [
  {
    nombre: 'Hotel Central',
    tipo: 'Sistema real · Full Stack',
    descripcion:
      'Software de reservas y registro de huéspedes para un hotel en Guadalupe, Huila. Página pública con búsqueda de disponibilidad y reservas con código, y panel de recepción con llegadas, salidas, habitaciones y usuarios por rol.',
    tecnologias: ['Spring Boot', 'Java 17', 'React', 'Vite', 'MySQL'],
    demo: 'https://hotel-central-ten.vercel.app',
    codigo: null,
    color: 'rojo',
    icono: '🏨',
  },
  {
    nombre: 'ResuelveUA',
    tipo: 'App web · Universidad de la Amazonia',
    descripcion:
      'Plataforma para reportar y hacer seguimiento a incidentes en el campus: daños eléctricos, fugas de agua e infraestructura. Muestra incidencias en vivo y estadísticas por estado.',
    tecnologias: ['React', 'Vite', 'Firebase'],
    demo: 'https://proyecto-final-v2-one.vercel.app',
    codigo: 'https://github.com/caren65vi/resuelve-ua',
    color: 'verde',
    icono: '🛠️',
  },
  {
    nombre: 'CompostLot',
    tipo: 'Sistema de información · PESI',
    descripcion:
      'Sistema de seguimiento del compostaje escolar de la IE Agroecológico Amazónico Camilo Torres: lotes, espacios, sensores, incidencias y producción de abono, con cuentas para docentes y estudiantes.',
    tecnologias: ['Java', 'JavaScript', 'HTML5', 'CSS3'],
    demo: 'https://app39.gitua.site/CompostLot/Login.html',
    codigo: null,
    color: 'tierra',
    icono: '🌱',
  },
  {
    nombre: 'Club Campestre Villa Katy',
    tipo: 'Proyecto SENA ADSO · Web + móvil',
    descripcion:
      'Sistema de gestión de un club campestre: reservas, estadías, restaurante, consumos, compras a proveedores y facturación electrónica, con autenticación JWT y app móvil.',
    tecnologias: ['React 19', 'Spring Boot', 'JWT', 'SQL Server', 'Flutter'],
    demo: null,
    codigo: null,
    color: 'azul',
    icono: '🌿',
  },
  {
    nombre: 'Portal Rick and Morty',
    tipo: 'Frontend · Consumo de API',
    descripcion:
      'Aplicación web que consume la API pública de Rick and Morty para explorar personajes, con filtros y vista de detalle.',
    tecnologias: ['React', 'API REST', 'CSS'],
    demo: 'https://pagina-rick-morty.vercel.app',
    codigo: 'https://github.com/caren65vi/PaginaRickMorty',
    color: 'morado',
    icono: '🛸',
  },
]

const HABILIDADES = [
  { grupo: 'Backend', items: ['Java', 'Spring Boot', 'APIs REST', 'JWT', 'Python', 'Node.js'] },
  { grupo: 'Frontend', items: ['React', 'Vite', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap'] },
  { grupo: 'Móvil', items: ['Flutter', 'Dart'] },
  { grupo: 'Bases de datos', items: ['MySQL', 'SQL Server', 'PostgreSQL', 'Firebase'] },
  { grupo: 'Herramientas', items: ['Git', 'GitHub', 'Docker', 'Vercel', 'VS Code', 'Figma'] },
]

const EXPERIENCIA = [
  {
    fecha: '2025 – 2026',
    titulo: 'Desarrollo del sistema Hotel Central',
    lugar: 'Hotel Central · Guadalupe, Huila',
    texto:
      'Análisis, diseño y desarrollo del sistema de reservas y recepción del hotel, a partir de mi trabajo como auxiliar administrativa y contable en el mismo negocio.',
  },
  {
    fecha: '2024 – 2025',
    titulo: 'Docente de informática',
    lugar: 'Politécnico Pedagógico y Empresarial de América S.A.S.',
    texto:
      'Clases de informática a dos grupos de unos 30 estudiantes: programación, bases de datos y soporte técnico, con material didáctico propio.',
  },
]

const FORMACION = [
  { fecha: '2023 – presente', titulo: 'Ingeniería de Sistemas', lugar: 'Universidad de la Amazonia' },
  { fecha: 'Hasta 2027', titulo: 'Tecnología en Análisis y Desarrollo de Software', lugar: 'SENA' },
  { fecha: 'Finalizado', titulo: 'Técnica en Contabilización de Operaciones Comerciales y Financieras', lugar: 'SENA' },
  { fecha: '2022', titulo: 'Misión TIC 2022', lugar: 'Universidad Nacional' },
]

const CERTIFICACIONES = [
  'Full Stack Spring Boot & Angular (2025)',
  'Cisco Networking Basics (2025)',
  'Metodología Scrum (2025)',
  'Git & GitHub Workshop (2025)',
]

const IDIOMAS = [
  { idioma: 'Español', nivel: 'Nativo' },
  { idioma: 'Inglés', nivel: 'Intermedio B1' },
  { idioma: 'Portugués', nivel: 'Básico' },
]

const SECCIONES = [
  ['inicio', 'Inicio'],
  ['sobre-mi', 'Sobre mí'],
  ['proyectos', 'Proyectos'],
  ['habilidades', 'Habilidades'],
  ['trayectoria', 'Trayectoria'],
  ['contacto', 'Contacto'],
]

/* ───────────────────────── Componentes ───────────────────────── */

function Nav() {
  const [abierto, setAbierto] = useState(false)
  const [activa, setActiva] = useState('inicio')
  const [scroll, setScroll] = useState(false)

  useEffect(() => {
    const onScroll = () => setScroll(window.scrollY > 20)
    window.addEventListener('scroll', onScroll, { passive: true })
    const obs = new IntersectionObserver(
      (entradas) => entradas.forEach((e) => e.isIntersecting && setActiva(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' }
    )
    SECCIONES.forEach(([id]) => {
      const el = document.getElementById(id)
      if (el) obs.observe(el)
    })
    return () => {
      window.removeEventListener('scroll', onScroll)
      obs.disconnect()
    }
  }, [])

  return (
    <header className={`nav ${scroll ? 'nav--scroll' : ''}`}>
      <div className="contenedor nav__fila">
        <a href="#inicio" className="logo" aria-label="Inicio">
          CG<span>.</span>
        </a>
        <button
          className="nav__boton"
          aria-label="Abrir menú"
          aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}
        >
          <span /><span /><span />
        </button>
        <nav className={`nav__menu ${abierto ? 'nav__menu--abierto' : ''}`}>
          {SECCIONES.map(([id, texto]) => (
            <a
              key={id}
              href={`#${id}`}
              className={activa === id ? 'activo' : ''}
              onClick={() => setAbierto(false)}
            >
              {texto}
            </a>
          ))}
        </nav>
      </div>
    </header>
  )
}

function Hero() {
  return (
    <section id="inicio" className="hero">
      <div className="contenedor hero__grid">
        <div className="revelar">
          <p className="etiqueta">
            <span className="punto" /> Buscando contrato de aprendizaje · etapa práctica
          </p>
          <h1>
            Hola, soy <span className="resaltado">Caren Viviana Gómez</span>
          </h1>
          <p className="hero__rol mono">Desarrolladora Full Stack · Java &amp; React</p>
          <p className="hero__texto">
            Estudiante de Ingeniería de Sistemas y aprendiz SENA en Análisis y Desarrollo de
            Software. Construyo sistemas web completos, del modelo de datos a la interfaz, para
            negocios reales.
          </p>
          <div className="botones">
            <a href="#proyectos" className="btn btn--primario">Ver proyectos</a>
            <a href="#contacto" className="btn btn--secundario">Contáctame</a>
          </div>
          <ul className="hero__datos">
            <li><strong>5</strong> proyectos destacados</li>
            <li><strong>Java · React</strong> stack principal</li>
            <li><strong>Florencia</strong> Caquetá, Colombia</li>
          </ul>
        </div>
        <div className="hero__foto revelar">
          <div className="foto-marco">
            <img src="/formal.png" alt="Caren Viviana Gómez Ramón" />
          </div>
        </div>
      </div>
    </section>
  )
}

function SobreMi() {
  return (
    <section id="sobre-mi" className="seccion">
      <div className="contenedor sobre">
        <div className="revelar">
          <p className="titulo-chico mono">01 · Sobre mí</p>
          <h2>Del problema real al software que lo resuelve</h2>
        </div>
        <div className="sobre__texto revelar">
          <p>
            Estudio Ingeniería de Sistemas en la Universidad de la Amazonia y la Tecnología en
            Análisis y Desarrollo de Software en el SENA. Mi fuerte es el backend con
            <strong> Java y Spring Boot</strong>, y lo complemento con <strong>React</strong> en el
            frontend y <strong>Flutter</strong> en móvil.
          </p>
          <p>
            También soy técnica en contabilidad y trabajé como auxiliar administrativa y docente de
            informática. Por eso entiendo cómo funcionan los procesos de un negocio y me gusta
            explicar con claridad lo que construyo.
          </p>
          <div className="idiomas">
            {IDIOMAS.map((i) => (
              <div key={i.idioma} className="idioma">
                <span>{i.idioma}</span>
                <small>{i.nivel}</small>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

function Proyectos() {
  return (
    <section id="proyectos" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="revelar">
          <p className="titulo-chico mono">02 · Proyectos</p>
          <h2>Lo que he construido</h2>
        </div>
        <div className="proyectos">
          {PROYECTOS.map((p) => (
            <article key={p.nombre} className={`proyecto proyecto--${p.color} revelar`}>
              <div className="proyecto__cabecera">
                <span className="proyecto__icono" aria-hidden="true">{p.icono}</span>
                <div className="proyecto__barra" aria-hidden="true">
                  <i /><i /><i />
                </div>
              </div>
              <div className="proyecto__cuerpo">
                <p className="proyecto__tipo mono">{p.tipo}</p>
                <h3>{p.nombre}</h3>
                <p>{p.descripcion}</p>
                <ul className="chips">
                  {p.tecnologias.map((t) => <li key={t}>{t}</li>)}
                </ul>
                <div className="proyecto__enlaces">
                  {p.demo && (
                    <a href={p.demo} target="_blank" rel="noreferrer" className="btn btn--chico btn--primario">
                      Ver demo ↗
                    </a>
                  )}
                  {p.codigo ? (
                    <a href={p.codigo} target="_blank" rel="noreferrer" className="btn btn--chico btn--secundario">
                      Código
                    </a>
                  ) : (
                    <span className="privado">Código privado · disponible a solicitud</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mas revelar">
          Más trabajos (Flutter, ejercicios del semillero y del SENA) en{' '}
          <a href={CONTACTO.github} target="_blank" rel="noreferrer">github.com/caren65vi</a>
        </p>
      </div>
    </section>
  )
}

function Habilidades() {
  return (
    <section id="habilidades" className="seccion">
      <div className="contenedor">
        <div className="revelar">
          <p className="titulo-chico mono">03 · Habilidades</p>
          <h2>Tecnologías con las que trabajo</h2>
        </div>
        <div className="habilidades">
          {HABILIDADES.map((h) => (
            <div key={h.grupo} className="habilidad revelar">
              <h3>{h.grupo}</h3>
              <ul className="chips">
                {h.items.map((i) => <li key={i}>{i}</li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

function Linea({ titulo, items }) {
  return (
    <div className="revelar">
      <h3 className="linea__titulo">{titulo}</h3>
      <ol className="linea">
        {items.map((i) => (
          <li key={i.titulo}>
            <span className="linea__fecha mono">{i.fecha}</span>
            <strong>{i.titulo}</strong>
            <span className="linea__lugar">{i.lugar}</span>
            {i.texto && <p>{i.texto}</p>}
          </li>
        ))}
      </ol>
    </div>
  )
}

function Trayectoria() {
  return (
    <section id="trayectoria" className="seccion seccion--alterna">
      <div className="contenedor">
        <div className="revelar">
          <p className="titulo-chico mono">04 · Trayectoria</p>
          <h2>Experiencia y formación</h2>
        </div>
        <div className="trayectoria">
          <Linea titulo="Experiencia" items={EXPERIENCIA} />
          <Linea titulo="Formación" items={FORMACION} />
        </div>
        <div className="certificados revelar">
          <h3 className="linea__titulo">Certificaciones</h3>
          <ul className="chips chips--grandes">
            {CERTIFICACIONES.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function Contacto() {
  return (
    <section id="contacto" className="seccion">
      <div className="contenedor contacto revelar">
        <p className="titulo-chico mono">05 · Contacto</p>
        <h2>¿Trabajamos juntos?</h2>
        <p className="contacto__texto">
          Busco un contrato de aprendizaje para mi etapa práctica como desarrolladora backend o full
          stack. Escríbeme y te respondo pronto.
        </p>
        <div className="botones botones--centro">
          <a href={`mailto:${CONTACTO.email}`} className="btn btn--primario">Enviar correo</a>
          <a href={CONTACTO.whatsapp} target="_blank" rel="noreferrer" className="btn btn--secundario">WhatsApp</a>
        </div>
        <ul className="contacto__lista">
          <li><span>Correo</span><a href={`mailto:${CONTACTO.email}`}>{CONTACTO.email}</a></li>
          <li><span>Teléfono</span><a href={CONTACTO.whatsapp} target="_blank" rel="noreferrer">{CONTACTO.telefono}</a></li>
          <li><span>GitHub</span><a href={CONTACTO.github} target="_blank" rel="noreferrer">github.com/caren65vi</a></li>
          <li><span>LinkedIn</span><a href={CONTACTO.linkedin} target="_blank" rel="noreferrer">Viviana Gómez</a></li>
        </ul>
      </div>
    </section>
  )
}

export default function App() {
  useEffect(() => {
    const obs = new IntersectionObserver(
      (entradas) =>
        entradas.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('visible')
            obs.unobserve(e.target)
          }
        }),
      { threshold: 0.12 }
    )
    document.querySelectorAll('.revelar').forEach((el) => obs.observe(el))
    return () => obs.disconnect()
  }, [])

  return (
    <>
      <Nav />
      <main>
        <Hero />
        <SobreMi />
        <Proyectos />
        <Habilidades />
        <Trayectoria />
        <Contacto />
      </main>
      <footer className="pie">
        <div className="contenedor">© {new Date().getFullYear()} Caren Viviana Gómez Ramón · Hecho con React + Vite</div>
      </footer>
    </>
  )
}
