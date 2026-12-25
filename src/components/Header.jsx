import { useState } from "react";
import logo from "../assets/images/logo.svg";
import hamburgerIcon from "../assets/images/icon-hamburger.svg";
import "./Header.css";

export default function Header() {

    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <header className="header">

            <a href="#" className="logo">
                <img src={logo} alt="Sunnyside" />
            </a>

            <button
                className="menu-toggle"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label="Toggle menu"
            >
                <img src={hamburgerIcon} alt="" />
            </button>

            <nav>
                <ul className={menuOpen ? "nav-links active" : "nav-links"}>
                    <li><a href="#about" onClick={() => setMenuOpen(false)}>About</a></li>
                    <li><a href="#services" onClick={() => setMenuOpen(false)}>Services</a></li>
                    <li><a href="#projects" onClick={() => setMenuOpen(false)}>Projects</a></li>
                    <li><a href="#contact" className="contact-btn" onClick={() => setMenuOpen(false)}>Contact</a></li>
                </ul>
            </nav>

        </header>
    );
}