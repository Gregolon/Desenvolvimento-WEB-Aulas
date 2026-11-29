import Button from "../components/Button";
import "../styles/hero.css";

export default function Hero() {
    return (
        <section id="hero">
            <span className="hero-shape hero-shape-small" aria-hidden="true" />
            <span className="hero-shape hero-shape-large" aria-hidden="true" />

            <div className="container hero-content">
                <p className="hero-tag desktop-only">Olá</p>
                <h1>Comida de mãe direto no seu apê, é só pedir que entregamos para você!</h1>
                <p className="hero-text">
                    Já pensou em matar a saudade daquela comida caseira? O melhor de tudo, nossas receitas são 100% saudáveis, bora entrar no shape.
                </p>
                <div className="hero-cta">
                    <span>
                        <Button text="Cadastre-se" />
                    </span>
                    <span className="desktop-only">
                        <Button text="Veja mais" secondary />
                    </span>
                </div>
            </div>
        </section>
    )
}
