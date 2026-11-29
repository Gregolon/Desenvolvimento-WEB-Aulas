import PricingCard from "../components/PricingCard";
import "../styles/pricing.css";

export default function Pricing() {
    return (
        <section id="pricing" className="section">
            <div className="container stack">
                <header className="section-header">
                    <p className="section-tag desktop-only">Planos e preços</p>
                    <h2>Nossos planos</h2>
                </header>

                <div className="pricing-grid">
                    <PricingCard
                        name="Básico"
                        description="Você tem direito a uma prova das comidas DonaFrost."
                        price="Grátis"
                        buttonText="Pedir agora"
                        buttonSecondary
                        features={["Retire na loja", "Apenas 1 por CPF"]}
                    />
                    <PricingCard
                        name="Premium"
                        description="Para quem precisa de uma marmita diária, muito saborosa."
                        price="R$ 89,90"
                        period="/mês"
                        badge="1º mês com desconto"
                        highlight
                        buttonText="Pedir agora"
                        features={["2 entregas", "5 refeições por semana", "2 sucos por semana"]}
                    />
                </div>
            </div>
        </section>
    )
}
