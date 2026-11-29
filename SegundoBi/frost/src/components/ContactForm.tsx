import { useState, type FormEvent } from "react";
import Button from "./Button";
import "../styles/contact.css";

interface IStatus {
    type: "success" | "error";
    text: string;
}

export default function ContactForm() {
    const [email, setEmail] = useState("");
    const [message, setMessage] = useState("");
    const [sending, setSending] = useState(false);
    const [status, setStatus] = useState<IStatus | null>(null);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        setSending(true);
        setStatus(null);

        try {
            const response = await fetch("/api/send-email", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, message }),
            });

            if (!response.ok) {
                const body = (await response.json().catch(() => ({}))) as { error?: string };
                throw new Error(body.error ?? "Erro ao enviar mensagem.");
            }

            setStatus({ type: "success", text: "Mensagem enviada! Em breve entraremos em contato." });
            setEmail("");
            setMessage("");
        } catch (error) {
            setStatus({
                type: "error",
                text: error instanceof Error ? error.message : "Erro ao enviar mensagem.",
            });
        } finally {
            setSending(false);
        }
    }

    return (
        <form className="contact-form" onSubmit={handleSubmit}>
            <input
                className="form-control"
                type="email"
                placeholder="Seu melhor e-mail"
                aria-label="Seu melhor e-mail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
            />
            <textarea
                className="form-control"
                placeholder="Escreva sua mensagem"
                aria-label="Mensagem"
                rows={5}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                required
            />
            <Button text={sending ? "Enviando..." : "Enviar"} type="submit" disabled={sending} />

            {status && (
                <p className={`form-status ${status.type}`} role="status">
                    {status.text}
                </p>
            )}
        </form>
    )
}
