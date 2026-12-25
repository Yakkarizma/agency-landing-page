import Header from "./Header";
import arrow from "../assets/images/icon-arrow-down.svg";
import "./Hero.css";

export default function Hero() {
    return (
        <section className="hero" id="home">

            <Header />

            <div className="hero-content">
                <h1>We are creatives</h1>

                <img src={arrow} alt="Scroll down" />
            </div>

        </section>
    );
}