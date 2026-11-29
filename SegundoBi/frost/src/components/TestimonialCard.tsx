import { StarIcon, UserIcon } from "./icons";
import "../styles/testimonials.css";

interface ITestimonialCardProps {
    name: string;
    role: string;
    text: string;
    rating: number;
    photo?: string;
}

export default function TestimonialCard({ name, role, text, rating, photo }: ITestimonialCardProps) {
    return (
        <article className="testimonial-card">
            <div className="testimonial-avatar">
                {photo ? <img src={photo} alt={`Foto de ${name}`} /> : <UserIcon />}
            </div>
            <p className="testimonial-text">{text}</p>
            <div className="testimonial-rating" aria-label={`Avaliação ${rating} de 5`}>
                {Array.from({ length: 5 }, (_, i) => (
                    <StarIcon key={i} filled={i < rating} />
                ))}
            </div>
            <div className="testimonial-author">
                <p className="testimonial-name">{name}</p>
                <p className="testimonial-role">{role}</p>
            </div>
        </article>
    )
}
