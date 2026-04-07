import { profile } from '../data/portfolio';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="container navbar__inner">
        <a href="#inicio" className="brand">
          {profile.name}
        </a>
        <nav className="nav-links">
          <a href="#sobre-mi">Sobre mí</a>
          <a href="#habilidades">Habilidades</a>
          <a href="#proyectos">Proyectos</a>
          <a href="#contacto" className="nav-cta">
            Contacto
          </a>
        </nav>
      </div>
    </header>
  );
}
