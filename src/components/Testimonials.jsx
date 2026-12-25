import "./Testimonials.css";
import emilyImage from "../assets/images/image-emily.jpg";
import thomasImage from "../assets/images/image-thomas.jpg";
import jennieImage from "../assets/images/image-jennie.jpg";

export default function Testimonials() {
    return(
        <section className="testimonials-container">
            <h2>CLIENT TESTIMONIALS</h2>
            <div className="testimonials-row">
                <div>
                    <div>
                        <img src={emilyImage} alt="Emily R."/>
                        <p>We put our trust in Sunnyside and they delivered, making sure our needs were met and deadlines were always hit.</p>
                        <h3>Emily R.</h3>
                        <p>Marketing Director</p>
                    </div>
                </div>

                <div>
                    <div>
                        <img src={thomasImage} alt="Thomas S."/>
                        <p>Sunnyside's enthusiasm coupled with their keen interest in our brand's success made it a satisfying and enjoyable experince.</p>
                        <h3>Thomas S.</h3>
                        <p>Chief Operating Officer</p>
                    </div>
                </div>

                <div>
                    <div>
                        <img src={jennieImage} alt="Jennie F."/>
                        <p>Incredible end result! Our sales increased over 400% when we worked with Sunnyside. Highly recommended!</p>
                        <h3>Jennie F.</h3>
                        <p>Business Owner</p>
                    </div>
                </div>

            </div>
        </section>
    )
}