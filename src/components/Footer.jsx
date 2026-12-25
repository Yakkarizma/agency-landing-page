import logo from "../assets/images/logo.svg";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faFacebook, faInstagram, faTwitter, faPinterest } from "@fortawesome/free-brands-svg-icons";

import "./Footer.css";

export default function Footer(){
    return(
        <section className="footer-container">
            <div>
                <div>
                    <a href="#" className="logo">
                        <img src={logo}/>
                    </a>
                </div>
                <div>
                    <ul className="footer-links">
                        <li><a href="#">About</a></li>
                        <li><a href="#">Services</a></li>
                        <li><a href="#">Contact</a></li>
                    </ul>
                </div>
                <div>
                    <ul className="socials">
                        <li>
                            <a href="#" aria-label="Facebook">
                                <FontAwesomeIcon icon={faFacebook} />
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="Instagram">
                                <FontAwesomeIcon icon={faInstagram} />
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="Twitter">
                                <FontAwesomeIcon icon={faTwitter} />
                            </a>
                        </li>
                        <li>
                            <a href="#" aria-label="Pinterest">
                                <FontAwesomeIcon icon={faPinterest} />
                            </a>
                        </li>
                    </ul>
                </div>
            </div>
        </section>
    )
}