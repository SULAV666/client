/**
 * Navbar — Fixed top navigation with brand, links, and mobile toggle.
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`navbar${scrolled ? ' scrolled' : ''}`} id="main-navbar">
      <div className="navbar__inner">
        <Link to="/" className="navbar__brand">
          <div>
            <div className="navbar__logo">
              3 Sister <span>Collection</span>
            </div>
            <div className="navbar__tagline">Premium South Asian Fashion</div>
          </div>
        </Link>

        <ul className={`navbar__links${menuOpen ? ' open' : ''}`}>
          <li>
            <a className="navbar__link" onClick={() => scrollToSection('hero')} href="#hero">
              Home
            </a>
          </li>
          <li>
            <a className="navbar__link" onClick={() => scrollToSection('products')} href="#products">
              Shop
            </a>
          </li>
          <li>
            <a className="navbar__link" onClick={() => scrollToSection('footer')} href="#footer">
              Contact
            </a>
          </li>
          <li>
            <Link to="/admin" className="navbar__admin-btn" onClick={() => setMenuOpen(false)}>
              Admin Panel
            </Link>
          </li>
        </ul>

        <button
          className="navbar__toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
          id="navbar-toggle"
        >
          <span style={menuOpen ? { transform: 'rotate(45deg) translate(5px, 5px)' } : {}} />
          <span style={menuOpen ? { opacity: 0 } : {}} />
          <span style={menuOpen ? { transform: 'rotate(-45deg) translate(5px, -5px)' } : {}} />
        </button>
      </div>
    </nav>
  );
}
