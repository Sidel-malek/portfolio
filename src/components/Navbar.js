import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import logo from "../Assets/logo.png";

const links = [
  { to: "/", label: "Home" },
  { to: "/project", label: "Projects" },
  { to: "/about", label: "About" },
  { to: "/resume", label: "Resume" },
];

function NavBar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY >= 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const close = () => setOpen(false);

  return (
    <header
      className={`nav${scrolled ? " is-scrolled" : ""}${open ? " is-open" : ""}`}
    >
      <nav className="wrap nav-row" aria-label="Main">
        <Link to="/" className="nav-logo" onClick={close}>
          <img src={logo} width="64" height="64" alt="Sidel Malek, home" />
        </Link>

        <button
          type="button"
          className="nav-toggle"
          aria-expanded={open}
          aria-controls="nav-links"
          onClick={() => setOpen(!open)}
        >
          {open ? "Close" : "Menu"}
        </button>

        <ul className="nav-links" id="nav-links">
          {links.map(({ to, label }) => (
            <li key={to}>
              <NavLink to={to} end onClick={close}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

export default NavBar;
