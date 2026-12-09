import "./Header.css";

function Header() {
  return (
    <header className="header container-fluid">
      <a className="header__brand" href="#">
        Mauricio Gualteros.
      </a>

      <nav className="header__nav">
        <a href="#">Inicio</a>
        <a href="#">Servicios</a>
        <a
          href="https://wa.me/573337060492"
          target="_blank"
          rel="noopener noreferrer"
        >
          Contacto
        </a>
      </nav>

      <a
        className="header__linkedin"
        href="https://www.linkedin.com/"
        target="_blank"
        rel="noopener noreferrer"
      >
        LinkedIn ↗
      </a>
    </header>
  );
}

export default Header;
