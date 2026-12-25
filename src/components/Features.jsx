import "./Features.css"

export default function Features() {
    return(
        <section className="features-container" >
            <div className="feature-row">
                <div className="feature-item-1 feature">
                    <div>
                        <h1>Transform your brand</h1>
                        <p>We are a full-service creative agency specializing in helping brands grow fast. Engage your clients through compelling visuals that do most of the marketing for you.</p>
                        <a href="#"> LEARN MORE </a>
                    </div>
                </div>
                <div className="feature-item-2 feature"></div>
            </div>
            <div className="feature-row">
                <div className="feature-item-3 feature"></div>
                <div className="feature-item-4 feature">
                    <div>
                        <h1>Stand out to the right audience</h1>
                        <p>Using a collaborative formula of designers, researchers, photographers, videographers, and copywriters, we'll build and extend your brand in digital places.</p>
                        <a href="#"> LEARN MORE </a>
                    </div>
                </div>
            </div>
            <div className="feature-row">
                <div className="feature-item-5 feature">
                    <div>
                        <h1>Graphic Design</h1>
                        <p>Great design makes you memorable. We deliver artwork that underscores your brand message and captures potential clients' attention.</p>
                    </div>
                </div>
                <div className="feature-item-6 feature">
                    <div>
                        <h1>Photography</h1>
                        <p>Increase your credibility by getting most stunning high-quality photos that improve your business image.</p>
                    </div>
                </div>
            </div>
        </section>
    )
}