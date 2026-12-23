import Planner from "./Planner";

export default function Hero({ onUsePlan }) {
    return (
        <section id="home" className="hero">
            <div className="container">
                <div>
                    <h1>We build websites and apps for growing startups</h1>
                    <p>From first idea to live product, one team handles design, code and launch.</p>
                    <a href="#contact" className="btn-light">Start a project</a>
                </div>
                <Planner onUsePlan={onUsePlan} />
            </div>  
        </section>
    );
}