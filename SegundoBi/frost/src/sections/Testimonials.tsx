import TestimonialCard from "../components/TestimonialCard";
import "../styles/testimonials.css";

const testimonials = [
    {
        name: "Mariana Costa",
        role: "Estudante",
        rating: 5,
        text: "A comida chega quentinha e tem gosto de casa. Virei cliente fiel!",
    },
    {
        name: "Rafael Lima",
        role: "Engenheiro",
        rating: 4,
        text: "Marmita diária sem complicação. Os pratos são saborosos e bem balanceados.",
    },
    {
        name: "Juliana Mendes",
        role: "Professora",
        rating: 5,
        text: "Finalmente encontrei comida caseira que cabe na minha rotina corrida.",
    },
];

export default function Testimonials() {
    return (
        <section id="testimonials" className="section">
            <div className="container stack">
                <header className="section-header">
                    <p className="section-tag desktop-only">Conselho de quem conhece</p>
                    <h2>Cada cliente importa!</h2>
                    <p>
                        Quem já pediu sabe da qualidade das nossas receitas. Acompanhe abaixo os depoimentos de quem já comprou e aprovou.
                    </p>
                </header>

                <div className="carousel">
                    <div className="carousel-content">
                        {testimonials.map((item) => (
                            <TestimonialCard key={item.name} {...item} />
                        ))}
                    </div>
                    {/* Cópia para o loop contínuo do carrossel */}
                    <div className="carousel-content" aria-hidden="true">
                        {testimonials.map((item) => (
                            <TestimonialCard key={item.name} {...item} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
