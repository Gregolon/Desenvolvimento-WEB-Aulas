import type { ReactNode } from "react";
import "../styles/card.css";

interface ICardProps {
    icon: ReactNode;
    title: string;
    text: string;
}

export default function Card({ icon, title, text }: ICardProps) {
    return (
        <article className="card">
            <span className="card-icon">{icon}</span>
            <div className="card-body">
                <h3>{title}</h3>
                <p>{text}</p>
            </div>
            <span className="card-bar" aria-hidden="true" />
        </article>
    )
}
