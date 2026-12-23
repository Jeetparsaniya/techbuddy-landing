import { useState } from "react";

export default function Navbar({ theme, toggleTheme }) {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="navbar">
      <a href="#home" className="logo" onClick={close}>TechBuddy Labs</a>

      <nav id="menu" className={open ? "open" : ""}>
        <a href="#services" onClick={close}>Services</a>
        <a href="#contact" onClick={close}>Contact</a>
      </nav>

      <div className="nav-actions">
        <button
          className="theme-btn"
          onClick={toggleTheme}
          aria-label={theme === "light" ? "Switch to dark mode" : "Switch to light mode"}
        >
          <i className={`fa-solid ${theme === "light" ? "fa-moon" : "fa-sun"}`} aria-hidden="true"></i>
        </button>

        <button
          className="theme-btn menu-btn"
          onClick={() => setOpen(!open)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          aria-controls="menu"
        >
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} aria-hidden="true"></i>
        </button>
      </div>
    </header>
  );
}