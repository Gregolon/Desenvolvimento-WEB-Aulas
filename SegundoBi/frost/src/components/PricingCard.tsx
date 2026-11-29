import Button from "./Button";
import { CheckIcon } from "./icons";
import "../styles/pricing.css";

interface IPricingCardProps {
    name: string;
    description: string;
    price: string;
    period?: string;
    badge?: string;
    highlight?: boolean;
    buttonText: string;
    buttonSecondary?: boolean;
    features: string[];
}

export default function PricingCard({
    name,
    description,
    price,
    period,
    badge,
    highlight = false,
    buttonText,
    buttonSecondary = false,
    features,
}: IPricingCardProps) {
    return (
        <article className={highlight ? "pricing-card premium" : "pricing-card"}>
            {badge && <span className="pricing-badge">{badge}</span>}

            <div className="plan">
                <h3>{name}</h3>
                <p>{description}</p>
            </div>

            <div className="price">
                <h2>{price}</h2>
                {period && <p>{period}</p>}
            </div>

            <Button text={buttonText} secondary={buttonSecondary} />

            <hr className="pricing-divider" />

            <ul className="features">
                {features.map((feature) => (
                    <li key={feature} className="feature">
                        <CheckIcon />
                        <span>{feature}</span>
                    </li>
                ))}
            </ul>
        </article>
    )
}
