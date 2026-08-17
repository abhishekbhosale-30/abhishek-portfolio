import React from "react";

function Navbar() {

  const closeMenu = () => {
    const nav = document.querySelector(".nav-links");
    const button = document.querySelector(".menu-button");

    if (nav) {
      nav.classList.remove("active");
    }

    if (button) {
      button.setAttribute("aria-expanded", "false");
    }
  };

  const toggleMenu = () => {
    const nav = document.querySelector(".nav-links");
    const button = document.querySelector(".menu-button");

    nav.classList.toggle("active");

    button.setAttribute(
      "aria-expanded",
      nav.classList.contains("active")
    );
  };

  return (
    <nav className="navbar">

      <div className="navbar-container">

        {/* Logo */}

        <a href="#home" className="logo">
          
          <span>Abhishek Bhosale</span>
        </a>


        {/* Mobile Menu */}

        <button
          className="menu-button"
          aria-label="Toggle navigation"
          aria-expanded="false"
          onClick={toggleMenu}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>


        {/* Navigation */}

        <ul className="nav-links">

          <li>
            <a href="#home" onClick={closeMenu}>
              <i className="fas fa-home"></i>
              <span>Home</span>
            </a>
          </li>

          <li>
            <a href="#about" onClick={closeMenu}>
              <i className="fas fa-user"></i>
              <span>About</span>
            </a>
          </li>

          <li>
            <a href="#skills" onClick={closeMenu}>
              <i className="fas fa-code"></i>
              <span>Skills</span>
            </a>
          </li>

          <li>
            <a href="#projects" onClick={closeMenu}>
              <i className="fas fa-folder-open"></i>
              <span>Projects</span>
            </a>
          </li>

          <li>
            <a href="#education" onClick={closeMenu}>
              <i className="fas fa-graduation-cap"></i>
              <span>Education</span>
            </a>
          </li>

          <li>
            <a href="#experience" onClick={closeMenu}>
              <i className="fas fa-briefcase"></i>
              <span>Experience</span>
            </a>
          </li>

          <li>
            <a href="#contact" onClick={closeMenu}>
              <i className="fas fa-envelope"></i>
              <span>Contact</span>
            </a>
          </li>

          <li>
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="resume-nav-btn"
              onClick={closeMenu}
            >
              <i className="fas fa-file-alt"></i>
              <span>Resume</span>
            </a>
          </li>

        </ul>

      </div>

    </nav>
  );
}

export default Navbar;