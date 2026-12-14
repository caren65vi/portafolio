import '@fontsource-variable/manrope/index.css'
import { ArrowDown, ArrowUpRight, Mail, MapPin, Menu, X, CodeXml, Hotel, Wrench, Sprout, TreePalm, Orbit } from 'lucide-react'
import { FaJava, FaLinkedin, FaGithub } from 'react-icons/fa'
import { SiSpringboot, SiReact, SiJavascript, SiMysql, SiGit } from 'react-icons/si'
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
    tipo: 'Desarrollo full stack · Guadalupe, Huila',
    procesos: [
      ['Huéspedes', 'Consulta de disponibilidad y reserva con un código de confirmación.'],
      ['Recepción', 'Registro de llegadas y salidas, control de habitaciones y gestión de usuarios por rol.'],
    ],
    descripcion:
      'Trabajé en la recepción del hotel y conocí de primera mano cómo se gestionaban las reservas. Diseñé y desarrollé una aplicación que conecta la página pública del hotel con el panel de recepción.',
    tecnologias: ['Spring Boot', 'Java 17', 'React', 'Vite', 'MySQL'],
    demo: 'https://hotel-central-ten.vercel.app',
    codigo: null,
    color: 'rojo',
    Icono: Hotel,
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
    Icono: Wrench,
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
    Icono: Sprout,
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
    Icono: TreePalm,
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
    Icono: Orbit,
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
    fecha: 'Feb 2024 – Jul 2025',
    titulo: 'Docente de informática',
    lugar: 'Politécnico Pedagógico y Empresarial de América S.A.S.',
    texto:
      'Clases de informática a dos grupos de unos 30 estudiantes: programación, bases de datos y soporte técnico, con material didáctico propio.',
  },
  {
    fecha: 'Ene 2023 – Jun 2023',
    titulo: 'Auxiliar administrativa y recepcionista',
    lugar: 'Hotel Central de Isa · Guadalupe, Huila',
    texto: 'Atención a huéspedes, gestión de la agenda y control de inventario y pedidos.',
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
  ['proyectos', 'Proyectos'],
  ['sobre-mi', 'Sobre mí'],
  ['habilidades', 'Habilidades'],
  ['trayectoria', 'Trayectoria'],
  ['contacto', 'Contacto'],
]

/* ───────────────────────── Componentes ───────────────────────── */

function Nav() {
  const [abierto, setAbierto] = useState(false)
  const [activa, setActiva] = useState('inicio')
  useEffect(() => {
    const actualizar = () => {
      const actual = SECCIONES.filter(([id]) => document.getElementById(id).getBoundingClientRect().top <= 135)
      const final = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      setActiva(final ? 'contacto' : actual.at(-1)?.[0] || 'inicio')
    }
    actualizar()
    window.addEventListener('scroll', actualizar, { passive: true })
    return () => window.removeEventListener('scroll', actualizar)
  }, [])

  const cerrar = () => setAbierto(false)
  return (
    <header onKeyDown={e => e.key === 'Escape' && cerrar()}>
      <div className="contenedor fila">
        <a href="#inicio" className="logo" aria-label="Inicio" onClick={cerrar}>CG<span>.</span></a>
        <button aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'} aria-expanded={abierto}
          onClick={() => setAbierto(!abierto)}>{abierto ? <X/> : <Menu/>}</button>
        <nav className={abierto ? 'abierto' : ''}>
          {SECCIONES.slice(0,-1).map(([id, texto]) => (
            <a key={id} href={'#'+id} aria-current={activa === id ? 'location' : undefined} onClick={cerrar}>{texto}</a>
          ))}
        </nav>
        <a href="#contacto" className="btn btn--primario" onClick={cerrar}>Contacto <ArrowUpRight/></a>
      </div>
    </header>
  )
}

const STACK = [[FaJava,'Java'], [SiSpringboot,'Spring Boot'], [SiReact,'React'],
  [SiJavascript,'JavaScript'], [SiMysql,'MySQL'], [SiGit,'Git']]

function Retrato() {
  return (
    <div className="retrato">
      <div className="arco"><img src="/caren.png" alt="Caren Viviana Gómez Ramón" fetchPriority="high" /></div>
      <svg className="destello" viewBox="0 0 90 90" aria-hidden="true">
        <path d="M40 4 Q42 41 74 44 Q42 46 40 84 Q37 46 6 44 Q37 41 40 4 M72 0 Q73 16 86 17 Q73 18 72 34 Q70 18 58 17 Q70 16 72 0"/>
      </svg>
      <svg className="rama" viewBox="0 0 152 320" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
        <path d="M5 318 C62 265 120 155 105 51 M105 75 Q76 33 98 3 Q113 36 105 75
          M106 108 Q119 59 150 49 Q144 85 106 108 M104 137 Q67 110 66 60 Q101 89 104 137
          M97 168 Q114 128 150 118 Q142 152 97 168 M86 199 Q52 162 56 120 Q85 144 86 199
          M68 235 Q97 186 142 188 Q120 224 68 235 M48 264 Q24 225 32 179 Q57 217 48 264
          M25 296 Q69 252 117 258 Q83 290 25 296"/>
      </svg>
      <div className="sello" aria-hidden="true"><CodeXml/></div>
    </div>
  )
}

function Hero() {
  return (
    <section id="inicio">
      <div className="contenedor hero">
        <div className="presentacion">
          <p className="estado">Disponible para contrato de aprendizaje</p>
          <h1>Caren Viviana<br/><em>Gómez Ramón</em></h1>
          <p className="rol">Desarrolladora Full Stack</p>
          <p className="intro">Desarrollo aplicaciones web con Java, Spring Boot y React. Terminé la etapa lectiva del SENA y busco una empresa para iniciar mi etapa productiva.</p>
          <div className="botones">
            <a href="#proyectos" className="btn btn--primario">Ver proyectos <ArrowDown/></a>
            <a href="#contacto" className="btn btn--secundario"><Mail/> Escríbeme</a>
          </div>
          <div className="redes">
            <a href={CONTACTO.github} target="_blank" rel="noreferrer" aria-label="GitHub"><FaGithub/></a>
            <a href={CONTACTO.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><FaLinkedin/></a>
            <span><MapPin/> Florencia, Caquetá, Colombia</span>
          </div>
        </div>
        <Retrato/>
      </div>
      <div className="banda"><ul className="contenedor stack">
        {STACK.map(([Icono, nombre]) => <li key={nombre}><Icono/>{nombre}</li>)}
      </ul></div>
    </section>
  )
}

function SobreMi() {
  return (
    <section id="sobre-mi" className="seccion">
      <div className="contenedor sobre">
        <div>
          <p className="titulo-chico mono">02 · Sobre mí</p>
          <h2>De la administración al desarrollo web</h2>
        </div>
        <div className="sobre__texto">
          <p>
            Estudio Ingeniería de Sistemas en la Universidad de la Amazonia y terminé la etapa
            lectiva de la Tecnología en Análisis y Desarrollo de Software del SENA. Me especializo
            en el desarrollo backend con <strong>Java y Spring Boot</strong>. Para las interfaces
            web uso <strong>React</strong> y para aplicaciones móviles, <strong>Flutter</strong>.
          </p>
          <p>
            Mi formación técnica en contabilidad y mi experiencia en recepción me ayudan a entender
            qué información necesita cada persona para hacer su trabajo. Como docente de informática,
            aprendí a explicar conceptos técnicos a grupos de distintos niveles.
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
        <div>
          <p className="titulo-chico mono">01 · Proyectos</p>
          <h2>Proyectos destacados</h2>
        </div>
        <div className="proyectos">
          {PROYECTOS.map((p) => (
            <article key={p.nombre} className={`proyecto proyecto--${p.color}`}>
              <div className="proyecto__cabecera">
                {p.procesos ? (
                  <div className="procesos">
                    <p><p.Icono/> Sistema de reservas</p>
                    {p.procesos.map(([rol, detalle]) => (
                      <div key={rol}><strong>{rol}</strong><p>{detalle}</p></div>
                    ))}
                  </div>
                ) : <span className="proyecto__icono" aria-hidden="true"><p.Icono/></span>}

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
                    <span className="privado"><a href={`mailto:${CONTACTO.email}?subject=${encodeURIComponent("Consulta sobre " + p.nombre)}`}>Solicitar acceso al código ↗</a></span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
        <p className="mas">
          Más proyectos de Flutter, del semillero y del SENA en{' '}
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
        <div>
          <p className="titulo-chico mono">03 · Habilidades</p>
          <h2>Tecnologías con las que trabajo</h2>
        </div>
        <div className="habilidades">
          {HABILIDADES.map((h) => (
            <div key={h.grupo} className="habilidad">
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
    <div>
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
        <div>
          <p className="titulo-chico mono">04 · Trayectoria</p>
          <h2>Experiencia y formación</h2>
        </div>
        <div className="trayectoria">
          <Linea titulo="Experiencia" items={EXPERIENCIA} />
          <Linea titulo="Formación" items={FORMACION} />
        </div>
        <div className="certificados">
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
      <div className="contenedor contacto">
        <p className="titulo-chico mono">05 · Contacto</p>
        <h2>¿Trabajamos juntos?</h2>
        <p className="contacto__texto">
          Busco un contrato de aprendizaje para mi etapa productiva en desarrollo backend o full stack. Escríbeme y te respondo pronto.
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
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Proyectos />
        <SobreMi />
        <Habilidades />
        <Trayectoria />
        <Contacto />
      </main>
      <footer className="pie">
        <div className="contenedor">© {new Date().getFullYear()} Caren Viviana Gómez Ramón </div>
      </footer>
    </>
  )
}
