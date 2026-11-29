import { navLinks } from "../data/navigation";
import Logo from "../assets/icons/Untitled.svg";
import "../styles/footer.css";

export default function Footer() {
    return (
        <footer className="site-footer">
            <div className="container footer-content">
                <img src={Logo} alt="Logo DonaFrost" width={160} height={58} />

                <nav aria-label="Rodapé">
                    <ul className="footer-links">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <p className="footer-copy">© 2026 DonaFrost. Todos os direitos reservados.</p>
        </footer>
    )
}
