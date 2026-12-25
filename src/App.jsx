import Features from "./components/Features"
import Gallery from "./components/Gallery"
import Hero from "./components/Hero"
import Testimonials from "./components/Testimonials"

export default function App() {
    return (
        <div className="container">
            <Hero />
            <Features/>
            <Testimonials/>
            <Gallery/>
        </div>
    )
}