import Card from "../components/Card";
import { MedalIcon } from "../components/icons";
import "../styles/solution.css";

const solutions = [
    {
        title: "Produto Vencedor",
        text: "Ideia matadora, nosso time já ganhou diversos eventos de inovação com nosso produto, entre eles podemos citar o CityFarm da FAG e Startup Garage.",
    },
    {
        title: "Receitas de família",
        text: "Pratos caseiros preparados com ingredientes frescos, com o tempero que você conhece desde criança.",
    },
    {
        title: "Entrega no seu apê",
        text: "Escolha pelo site e receba no conforto da sua casa, quentinho e pronto para comer.",
    },
];

export default function Solutions() {
    return (
        <section id="solution" className="section">
            <div className="container stack">
                <header className="section-header">
                    <p className="section-tag">Soluções</p>
                    <h2>Sob medida para você</h2>
                    <p>
                        Inovação é com a gente! A <strong>DonaFrost</strong> já conquistou diversos clientes, seja você mais um deles,
                        veja tudo que pode ganhar com nossos serviços.
                    </p>
                </header>

                <div className="even-columns solution-grid">
                    {solutions.map((solution) => (
                        <Card key={solution.title} icon={<MedalIcon />} title={solution.title} text={solution.text} />
                    ))}
                </div>
            </div>
        </section>
    )
}
