
import { useState } from 'react';

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className="header">
      <div className="nav-wrap">

        {/* Logo */}
        <a href="/" className="brand" onClick={closeMenu}>
          <span className="brand-mark">H</span>

          <span>
            HARVEST <i>TABLE</i>
          </span>
        </a>

        {/* Mobile Menu Button */}
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        {/* Navigation Links */}
        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>

          <a href="/" onClick={closeMenu}>Home</a>

          <a href="/about" onClick={closeMenu}>About</a>

          <a href="/menu" onClick={closeMenu}>Menu</a>

          <a href="/gallery" onClick={closeMenu}>Gallery</a>

          <a href="/contact" onClick={closeMenu}>Contact</a>

          <a
            href="/contact"
            className="nav-book"
            onClick={closeMenu}
          >
            Book a Table <span>↗</span>
          </a>

        </nav>
      </div>
    </header>
  );
}

export default Navbar;
