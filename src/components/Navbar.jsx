// Navbar.jsx — sticky navigation bar shown on every page.
// Uses NavLink (instead of plain Link) so the current page is highlighted
// automatically via the "active" class.
import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import Logo from "./Logo.jsx";

// Central list of nav items keeps the markup tidy and easy to update.
const NAV_ITEMS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Projects", path: "/projects" },
  { label: "Services", path: "/services" },
  { label: "References", path: "/references" },
  { label: "Contact", path: "/contact" },
];

function Navbar() {
  // Tracks whether the mobile dropdown menu is open.
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <nav className="container navbar__inner" aria-label="Main navigation">
        {/* Clicking the logo always returns to the Home page */}
        <Link to="/" onClick={() => setMenuOpen(false)}>
          <Logo />
        </Link>

        {/* Hamburger button — only visible on small screens (see CSS) */}
        <button
          className="navbar__toggle"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>

        <ul className={`navbar__links ${menuOpen ? "open" : ""}`}>
          {NAV_ITEMS.map((item) => (
            <li key={item.path}>
              <NavLink
                to={item.path}
                end={item.path === "/"}
                onClick={() => setMenuOpen(false)}
              >
                {item.label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
