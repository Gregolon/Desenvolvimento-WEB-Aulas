import ContactForm from "../components/ContactForm";

export default function Contact() {
    return (
        <section id="contact" className="section">
            <div className="container stack">
                <header className="section-header">
                    <p className="section-tag">Envie sua dúvida</p>
                    <h2>Entre em contato</h2>
                    <p>
                        Tire suas dúvidas sobre nossos produtos, pedidos e planos. Deixe seu e-mail e sua mensagem que responderemos em breve.
                    </p>
                </header>

                <ContactForm />
            </div>
        </section>
    )
}
