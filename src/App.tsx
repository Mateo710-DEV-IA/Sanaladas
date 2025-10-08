import React, { useState } from 'react';
import './App.css'; // Importa los estilos

// URLs proporcionadas
const LOGO_URL = 'https://www.sanaladas.com/wp-content/uploads/2019/03/sanaladas-logo.png';
const BACKGROUND_URL = 'https://www.sanaladas.com/wp-content/uploads/2021/08/Foto-portada-web-DEF.jpg';

function App() {
  // Los enlaces de la navegación
  const navLinks = [
    'PIDE AHORA',
    'CATERINGS',
    'CREA TU CATERING',
    'SOBRE NOSOTROS',
    'BLOG',
    'CONTACTO',
  ];

  const [navOpen, setNavOpen] = useState(false);

  return (
    <div className="sanaladas-replica">

      {/* 1. BARRA SUPERIOR DE CONTACTO */}
      <header className="top-bar">
        <div className="container">
          <span>📞 620 724 491</span>
          <span>|</span>
          <span>✉️ hola@sanaladas.com</span>
        </div>
      </header>

      {/* 2. BARRA DE NAVEGACIÓN PRINCIPAL */}
      <nav className="main-nav">
        <div className="container nav-content">
          <div className="logo-container">
            {/* El div envuelve el logo para que el texto 'SANALADAS' aparezca junto a la imagen */}
            <img src={LOGO_URL} alt="SANALADAS Logo" className="logo-img" />
          </div>
          {/* Botón hamburguesa */}
          <button
            className={`hamburger ${navOpen ? 'is-active' : ''}`}
            onClick={() => setNavOpen(!navOpen)}
            aria-label="Abrir menú"
            aria-expanded={navOpen}
          >
            <span />
            <span />
            <span />
          </button>
          {/* Menú de navegación */}
          <ul className={`nav-links ${navOpen ? 'open' : ''}`}>
            {navLinks.map((link, index) => (
              <li key={index}>
                <a href="#">{link}</a>
              </li>
            ))}
          </ul>
        </div>
      </nav>

      {/* 3 & 4. SECCIÓN HERO (CONTENIDO PRINCIPAL Y IMAGEN) */}
      <main className="hero-section">
        <div className="container hero-content">
          
          {/* texto y boton */}
          <div className="text-area">
            <h1 className="tagline">
              Especialistas en ensaladas, <br />
              wraps y finger food
            </h1>
            <h2 className="main-title">
              Tu catering saludable <br />
              en Barcelona
            </h2>
            <button className="cta-button">
              PROPUESTA GASTRONÓMICA
            </button>
           
          </div>
          
          {/* Lado derecho: Imagen */}
          <div className="image-area">
            <img
              src="https://www.sanaladas.com/wp-content/uploads/2021/08/Foto-portada-web-DEF.jpg"
              alt="Catering saludable"
              className="hero-img hero-img-desktop"
            />
            <img
              src="https://www.sanaladas.com/wp-content/uploads/2021/08/Foto-portada-mo%CC%81vil-DEF.jpg"
              alt="Catering saludable móvil"
              className="hero-img hero-img-mobile"
            />
          </div>
        </div>
      </main>
         {/* 5. SECCIÓN TIPO DE CATERING (Basada en la imagen) */}
      <section className="catering-type-section">
        <div className="container">
          <h2 className="section-title">¿QUÉ TIPO DE CATERING NECESITAS?</h2>
          <p className="section-subtitle">
            ¿Tienes una reunión, workshop, celebración laboral, encuentro social, rodaje...?
          </p>

          <div className="catering-content">
            <div className="catering-text-area">
              <p>
                Sanaladas ofrece un **catering sano, característico y desenfadado**.
              </p>
              <p>
                Por su agilidad, permite **adaptarlo al tiempo que la agenda permita**, sin perder un ápice del placer y bienestar que proporciona la comida sana y casera.
              </p>
              <p>
                Somos tu catering en Barcelona.
              </p>
              <button className="catering-cta-button">
                ¡DESCUBRE NUESTRA PROPUESTA!
              </button>
            </div>

            <div className="catering-image-area">
              {/* La imagen es la misma que la del input del usuario */}
              <img src="https://www.sanaladas.com/wp-content/uploads/2025/03/Team-Building-scaled-e1740827001601-800x624.jpg" alt="Personas en un evento de catering" className="catering-img" />
            </div>
          </div>
        </div>
      </section>
        <section className="sanaladas-aporta-section">
      {/* Título de la sección */}
      <h2 className="sanaladas-aporta-title">
        ¿QUÉ APORTA SANALADAS?
      </h2>

      <div className="sanaladas-aporta-content">
        {/* Columna Izquierda de Beneficios */}
        <div className="sanaladas-aporta-column sanaladas-aporta-column--left">
          
          {/* Item 1: BUEN AMBIENTE */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--right">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">👥</span>
              BUEN AMBIENTE
            </h3>
            <p className="sanaladas-item-text">
              El formato finger food y muestras especialidades, favorecen un entorno distendido y amable.
            </p>
          </div>

          {/* Item 2: PERSONALIZACIÓN */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--right">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">🤸‍♀️</span>
              PERSONALIZACIÓN
            </h3>
            <p className="sanaladas-item-text">
              Ofrecemos un servicio flexible donde incorporamos tus objetivos y los requerimientos especiales que puedan haber, a nuestra propuesta gastronómica.
            </p>
          </div>

          {/* Item 3: CERCANÍA */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--right">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">👩‍🍳</span>
              CERCANÍA
            </h3>
            <p className="sanaladas-item-text">
              Ahí estaremos todo lo que nos necesites, tú decides.
            </p>
          </div>
        </div>

        {/* Imagen Central */}
        <div className="sanaladas-aporta-image-container">
          <div className="sanaladas-aporta-image-circle">
            <img 
              src="https://www.sanaladas.com/wp-content/uploads/2019/04/que-te-aporta-sanaladas.png"
              alt="Plato de ensalada en formato creativo" 
              className="sanaladas-aporta-image"
            />
          </div>
        </div>

        {/* Columna Derecha de Beneficios */}
        <div className="sanaladas-aporta-column sanaladas-aporta-column--right">
          
          {/* Item 4: UN ESTILO DE VIDA SALUDABLE */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--left">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">❤️</span>
              UN ESTILO DE VIDA SALUDABLE
            </h3>
            <p className="sanaladas-item-text">
              Recetas de siempre presentadas de una forma creativa y desenfadada.
            </p>
          </div>

          {/* Item 5: MATERIALES BIOCOMPOSTABLES */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--left">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">🌿</span>
              MATERIALES BIOCOMPOSTABLES
            </h3>
            <p className="sanaladas-item-text">
              Nos preocupa el medio ambiente y por ello trabajamos para que cada vez haya más materiales compostables.
            </p>
          </div>

          {/* Item 6: SOLUCIONES */}
          <div className="sanaladas-aporta-item sanaladas-aporta-item--left">
            <h3 className="sanaladas-item-title">
              <span className="sanaladas-item-icon">👍</span>
              SOLUCIONES
            </h3>
            <p className="sanaladas-item-text">
              Podemos encargarnos de todo el proceso, desde el alquiler, montaje y coordinación de los elementos necesarios, hasta el personal adecuado.
            </p>
          </div>
        </div>
      </div>
    </section>

    </div> 
  );
}

export default App;
