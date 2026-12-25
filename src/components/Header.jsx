import logo from "../assets/images/logo.svg";
import "./Header.css";

export default function Header() {
    return (
        <header className="header">

            <a href="#" className="logo">
                <img src={logo}/>
            </a>

            <nav>
                <ul className="nav-links">
                    <li><a href="#">About</a></li>
                    <li><a href="#">Services</a></li>
                    <li><a href="#">Projects</a></li>
                    <li><a href="#" className="contact-btn">Contact</a></li>
                </ul>
            </nav>

        </header>
    );
}