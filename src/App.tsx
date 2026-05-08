import { useState } from 'react'
import { Three3DModel } from './components/Three3DModel'
import './App.css'

function App() {
  const [activeTab, setActiveTab] = useState('about')

  return (
    <>
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-background"></div>
        <div className="hero-content">
          <div className="profile-image-container">
            <img src="https://i.pinimg.com/736x/77/7c/64/777c645d10459ed2c7496c2a6a903fbc.jpg" alt="Perfil" className="profile-image" />
            <div className="profile-badge">Adan</div>
          </div>
          <div className="hero-text">
            <h1 className="hero-title">Bienvenido a mi universo</h1>
            <p className="hero-subtitle">Desarrollador • Gamer • Deportista • Electrónico</p>
            <div className="hero-stats">
              <div className="stat">
                <span className="stat-number">+3</span>
                <span className="stat-label">Años en Tech</span>
              </div>
              <div className="stat">
                <span className="stat-number">100%</span>
                <span className="stat-label">Pasión</span>
              </div>
              <div className="stat">
                <span className="stat-number">∞</span>
                <span className="stat-label">Curiosidad</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="about-section">
        <div className="container">
          <h2 className="section-title">Sobre Mí</h2>
          <div className="about-grid">
            <div className="about-card">
              <div className="card-image">
                <img src="https://i.pinimg.com/736x/e7/18/de/e718de74d25e0e9a2cf62cd126b3abb5.jpg" alt="Sobre mí" />
              </div>
              <div className="card-content">
                <h3>Mi Historia</h3>
                <p>
                  Soy un joven apasionado por la tecnología y la innovación. Desde pequeño, he sentido fascinación por cómo 
                  funcionan las cosas. Mi viaje en la informática comenzó hace años y ha sido una montaña rusa de 
                  aprendizaje constante. Combinando mi amor por el deporte, la electrónica y los videojuegos, 
                  he construido una vida equilibrada entre la actividad física y el desarrollo mental.
                </p>
                <p>
                  Creo que la mejor forma de aprender es haciendo, probando y fallando. Cada error es una lección, 
                  y cada proyecto es una oportunidad para mejorar.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interests Section */}
      <section className="interests-section">
        <div className="container">
          <h2 className="section-title">Mis Pasiones</h2>
          
          <div className="tabs">
            <button 
              className={`tab-button ${activeTab === 'about' ? 'active' : ''}`}
              onClick={() => setActiveTab('about')}
            >
              💻 Informática
            </button>
            <button 
              className={`tab-button ${activeTab === 'sports' ? 'active' : ''}`}
              onClick={() => setActiveTab('sports')}
            >
              ⚽ Deportes
            </button>
            <button 
              className={`tab-button ${activeTab === 'electronics' ? 'active' : ''}`}
              onClick={() => setActiveTab('electronics')}
            >
              ⚡ Electrónica
            </button>
            <button 
              className={`tab-button ${activeTab === 'gaming' ? 'active' : ''}`}
              onClick={() => setActiveTab('gaming')}
            >
              🎮 Gaming
            </button>
          </div>

          <div className="tab-content">
            {activeTab === 'about' && (
              <div className="interest-card">
                <div className="interest-image">
                  <img src="https://media.licdn.com/dms/image/v2/D5603AQFaT5grWJCchQ/profile-displayphoto-scale_400_400/B56ZwXLHpiHAAg-/0/1769915318405?e=2147483647&v=beta&t=JpPOAqrRXa2cdpiqqXB4Dor6iOOR0ZeKHUgJxNyIpXQ" alt="Programación" />
                </div>
                <div className="interest-text">
                  <h3>Desarrollo de Software</h3>
                  <p>
                    Especialista en desarrollo web full-stack. Domino lenguajes como JavaScript, TypeScript, Python y C++. 
                    Me encanta crear aplicaciones que resuelvan problemas reales y ofrezcan excelentes experiencias de usuario.
                  </p>
                  <div className="skills-list">
                    <span className="skill-tag">React</span>
                    <span className="skill-tag">TypeScript</span>
                    <span className="skill-tag">Node.js</span>
                    <span className="skill-tag">Three.js</span>
                    <span className="skill-tag">WebGL</span>
                    <span className="skill-tag">Laravel</span>
                    <span className="skill-tag">PHP</span>
                    <span className="skill-tag">Django</span>
                    <span className="skill-tag">Flask</span>
                    <span className="skill-tag">Python</span>
                    <span className="skill-tag">Web APIs</span>
                    <span className="skill-tag">SQL</span>
                  </div>
                  <p style={{ marginTop: '1.5rem' }}>
                    Mi objetivo es continuar creciendo como desarrollador, aprendiendo nuevas tecnologías y contribuyendo 
                    a proyectos que marquen la diferencia.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'sports' && (
              <div className="interest-card">
                <div className="interest-image">
                  <img src="https://uomus.edu.iq/img/depimages/newsimages/WameedMUCDepNew_2021_11458414_1.jpg" alt="Deportes" />
                </div>
                <div className="interest-text">
                  <h3>Vida Activa y Saludable</h3>
                  <p>
                    El deporte es mi desconexión perfecta de la pantalla. Creo en el equilibrio entre mente y cuerpo. 
                    Practico regularmente varias disciplinas que me mantienen en forma y con energía para afrontar nuevos retos.
                  </p>
                  <div className="sports-list">
                    <div className="sport-item">
                      <h4>Fútbol</h4>
                      <p>Mi pasión deportiva desde la infancia</p>
                    </div>
                    <div className="sport-item">
                      <h4>Natación</h4>
                      <p>Cardio y entrenamiento de resistencia</p>
                    </div>
                    <div className="sport-item">
                      <h4>Ciclismo</h4>
                      <p>Aventura y libertad en dos ruedas</p>
                    </div>
                    <div className="sport-item">
                      <h4>Gym</h4>
                      <p>Fortaleza y disciplina muscular</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'electronics' && (
              <div className="interest-card">
                <div className="interest-image">
                  <img src="https://electronicaonline.net/wp-content/uploads/2024/03/diferencia-entre-electronica-analogica-y-digital.webp" alt="Electrónica" />
                </div>
                <div className="interest-text">
                  <h3>Proyectos Electrónicos</h3>
                  <p>
                    Fascinado por la electrónica y la automatización. Me encanta construir circuitos, programar microcontroladores 
                    y crear dispositivos IoT. La electrónica es donde la programación se encuentra con el mundo físico.
                  </p>
                  <div className="skills-list">
                    <span className="skill-tag">Arduino</span>
                    <span className="skill-tag">Raspberry Pi</span>
                    <span className="skill-tag">Circuit Design</span>
                    <span className="skill-tag">IoT</span>
                    <span className="skill-tag">PCB</span>
                    <span className="skill-tag">Sensors</span>
                  </div>
                  <p style={{ marginTop: '1.5rem' }}>
                    Algunos de mis proyectos incluyen sistemas de automatización del hogar, drones modificados 
                    y dispositivos de monitoreo personalizados.
                  </p>
                </div>
              </div>
            )}

            {activeTab === 'gaming' && (
              <div className="interest-card">
                <div className="interest-image">
                  <img src="https://wallpapers.com/images/high/anime-boy-gamer-1920-x-1200-c34zdttcciqz3s4e.jpg" alt="Gaming" />
                </div>
                <div className="interest-text">
                  <h3>Videojuegos AAA</h3>
                  <p>
                    Amante de los videojuegos AAA con narrativas profundas y mundos inmersivos. Los videojuegos no son solo 
                    entretenimiento para mí, son una forma de arte que combina programación, diseño y creatividad.
                  </p>
                  <div className="games-list">
                    <div className="game-item">
                      <h4>The Witcher 3</h4>
                      <p>Mundo abierto inmersivo</p>
                    </div>
                    <div className="game-item">
                      <h4>Cyberpunk 2077</h4>
                      <p>Distopia futurista fascinante</p>
                    </div>
                    <div className="game-item">
                      <h4>Elden Ring</h4>
                      <p>Desafío y exploración</p>
                    </div>
                    <div className="game-item">
                      <h4>Red Dead Redemption 2</h4>
                      <p>Narrativa cinematográfica</p>
                    </div>
                  </div>
                  <p style={{ marginTop: '1.5rem' }}>
                    Estudio game design como una forma de entender mejor la programación y la experiencia del usuario.
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="portfolio-section">
        <div className="container">
          <h2 className="section-title">Proyectos Destacados</h2>
          <div className="portfolio-grid">
            <div className="portfolio-card">
              <div className="portfolio-image app-image">
                <img src="https://help.apple.com/assets/698A7AD229958FFB710D1B08/698A7AD58D2FBCE53F04F687/es_419/064d32ed3911cf3ec85caed4e9bca785.png" alt="Proyecto 1" />
              </div>
              <h3>App de Fitness</h3>
              <p>Aplicación web para monitorear entrenamientos y progreso físico con gráficas en tiempo real.</p>
              <div className="card-tags">
                <span>React</span>
                <span>Node.js</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image">
                <img src="https://thumbs.dreamstime.com/b/tablero-inteligente-para-el-sistema-de-monitoreo-iot-panel-del-hogar-administra-control-controla-la-temperatura-mandos-energ%C3%ADa-y-396421636.jpg" alt="Proyecto 2" />
              </div>
              <h3>Sistema IoT Smart Home</h3>
              <p>Automatización del hogar con sensores y control remoto vía aplicación móvil.</p>
              <div className="card-tags">
                <span>Arduino</span>
                <span>IoT</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image mod-image">
                <img src="https://www.cyfe.com/wp-content/uploads/2020/04/GA-dash-v2.jpg" alt="Proyecto 3" />
              </div>
              <h3>Dashboard Analytics</h3>
              <p>Plataforma de análisis de datos con visualizaciones interactivas y reportes automatizados.</p>
              <div className="card-tags">
                <span>TypeScript</span>
                <span>D3.js</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image mod-image">
                <img src="https://i.ytimg.com/vi/eY23OxR0tmM/maxresdefault.jpg" alt="Proyecto 4" />
              </div>
              <h3>Game Mod Framework</h3>
              <p>Framework para crear modificaciones en videojuegos con interfaz visual intuitiva.</p>
              <div className="card-tags">
                <span>C++</span>
                <span>Game Dev</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image">
                <img src="https://i.ytimg.com/vi/DbtM8cnvdz8/maxresdefault.jpg" alt="Proyecto 5" />
              </div>
              <h3>Audio Container Manager BO2/BO3</h3>
              <p>Editor y gestor profesional de contenedores de audio de bajo nivel para Call of Duty BO2/BO3. Interfaz intuitiva con procesamiento eficiente.</p>
              <div className="card-tags">
                <span>Rust</span>
                <span>Tauri</span>
                <span>React</span>
                <span>TypeScript</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image mod-image">
                <img src="https://dlcdnwebimgs.asus.com/gain/2AE5D87A-4421-4CF3-8EF3-85295EC13964/fwebp" alt="Proyecto 6" />
              </div>
              <h3>ASUS ROG Ecommerce</h3>
              <p>Plataforma ecommerce multiplataforma con web (Laravel + MySQL) y aplicación móvil (Kotlin + MySQL) para la línea gaming de ASUS.</p>
              <div className="card-tags">
                <span>Laravel</span>
                <span>Kotlin</span>
                <span>MySQL</span>
                <span>E-commerce</span>
              </div>
            </div>

            <div className="portfolio-card three-d-card">
              <div className="portfolio-image three-d-container">
                <Three3DModel />
              </div>
              <h3>ROG Landing Pages</h3>
              <p>Landing pages de alta gama con modelos 3D interactivos, animaciones premium y experiencia visual inmersiva.</p>
              <div className="card-tags">
                <span>Three.js</span>
                <span>GSAP</span>
                <span>React</span>
                <span>Laravel</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image mod-image">
                <img src="https://cobaltblueweb.com/wp-content/uploads/web_Responsive.png" alt="Proyecto 8" />
              </div>
              <h3>Sitio Web Empresarial</h3>
              <p>Plataforma empresarial moderna con gestión de contenidos, autenticación segura y base de datos en tiempo real con Supabase.</p>
              <div className="card-tags">
                <span>Astro</span>
                <span>React</span>
                <span>GSAP</span>
                <span>Supabase</span>
              </div>
            </div>

            <div className="portfolio-card">
              <div className="portfolio-image mod-image">
                <img src="https://img.freepik.com/free-vector/landing-page-template-second-hand-fashion-store_52683-109215.jpg?semt=ais_hybrid&w=740&q=80" alt="Proyecto 9" />
              </div>
              <h3>Ecommerce Avanzado</h3>
              <p>Tienda en línea de alto rendimiento con búsqueda avanzada, carrito persistente y sincronización en tiempo real.</p>
              <div className="card-tags">
                <span>Astro</span>
                <span>React</span>
                <span>TypeScript</span>
                <span>Supabase</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="skills-section">
        <div className="container">
          <h2 className="section-title">Habilidades Técnicas</h2>
          <div className="skills-grid">
            <div className="skill-category">
              <h3>Lenguajes</h3>
              <div className="skill-bars">
                <div className="skill-bar">
                  <span>JavaScript/TypeScript</span>
                  <div className="bar"><div className="progress" style={{ width: '95%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Python</span>
                  <div className="bar"><div className="progress" style={{ width: '85%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>C++</span>
                  <div className="bar"><div className="progress" style={{ width: '80%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>SQL</span>
                  <div className="bar"><div className="progress" style={{ width: '88%' }}></div></div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <h3>Frontend</h3>
              <div className="skill-bars">
                <div className="skill-bar">
                  <span>React</span>
                  <div className="bar"><div className="progress" style={{ width: '92%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>CSS/SCSS</span>
                  <div className="bar"><div className="progress" style={{ width: '90%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Vue.js</span>
                  <div className="bar"><div className="progress" style={{ width: '75%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Responsive Design</span>
                  <div className="bar"><div className="progress" style={{ width: '93%' }}></div></div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <h3>Backend</h3>
              <div className="skill-bars">
                <div className="skill-bar">
                  <span>Node.js</span>
                  <div className="bar"><div className="progress" style={{ width: '88%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Express</span>
                  <div className="bar"><div className="progress" style={{ width: '87%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>MongoDB</span>
                  <div className="bar"><div className="progress" style={{ width: '82%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>APIs REST</span>
                  <div className="bar"><div className="progress" style={{ width: '90%' }}></div></div>
                </div>
              </div>
            </div>

            <div className="skill-category">
              <h3>Herramientas</h3>
              <div className="skill-bars">
                <div className="skill-bar">
                  <span>Git</span>
                  <div className="bar"><div className="progress" style={{ width: '89%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Docker</span>
                  <div className="bar"><div className="progress" style={{ width: '78%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Linux</span>
                  <div className="bar"><div className="progress" style={{ width: '85%' }}></div></div>
                </div>
                <div className="skill-bar">
                  <span>Arduino IDE</span>
                  <div className="bar"><div className="progress" style={{ width: '83%' }}></div></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="contact-section">
        <div className="container">
          <h2 className="section-title">Conectemos</h2>
          <div className="contact-content">
            <p>¿Tienes un proyecto en mente? ¿Quieres colaborar? Estoy abierto a nuevas oportunidades y desafíos.</p>
            <div className="contact-links">
              <a href="#" className="contact-button">Enviar Email</a>
              <a href="#" className="contact-button secondary">GitHub</a>
              <a href="#" className="contact-button secondary">LinkedIn</a>
              <a href="#" className="contact-button secondary">Twitter</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>&copy; 2026. Todos los derechos reservados</p>
        </div>
      </footer>
    </>
  )
}

export default App
