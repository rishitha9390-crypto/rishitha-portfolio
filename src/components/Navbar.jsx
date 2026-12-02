import { useEffect, useState } from 'react';
import { Download, Menu, X } from 'lucide-react';

export default function Navbar({
  brandName,
  brandInitials,
  links,
  resume,
  activeSection,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const handleLinkClick = () => {
    setMenuOpen(false);
  };

  return (
    <div className="navbar-wrap">
      <nav className={`navbar ${scrolled ? 'is-scrolled' : ''}`} aria-label="Primary navigation">
        <a href="#top" className="brand-link" onClick={handleLinkClick}>
          <span className="brand-mark" aria-hidden="true">
            {brandInitials}
          </span>
          <span>{brandName}</span>
        </a>

        <div className="nav-links">
          {links.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="nav-actions">
          <a
            href={resume.url}
            download={resume.fileName}
            className="btn btn-secondary btn-sm nav-resume-desktop"
          >
            <Download size={15} aria-hidden="true" />
            <span>Resume</span>
          </a>

          <button
            type="button"
            className="menu-toggle"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation-drawer"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div id="mobile-navigation-drawer" className="mobile-drawer">
          <div className="mobile-drawer-links">
            {links.map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                className={`nav-link ${activeSection === link.id ? 'is-active' : ''}`}
                onClick={handleLinkClick}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={resume.url}
            download={resume.fileName}
            className="btn btn-primary btn-sm"
            style={{ width: '100%' }}
            onClick={handleLinkClick}
          >
            <Download size={15} aria-hidden="true" />
            <span>{resume.label}</span>
          </a>
        </div>
      )}
    </div>
  );
}
