import { useEffect, useState } from "react";
import Button from "../components/Button";
import { navLinks } from "../data/navigation";
import Logo from "../assets/icons/Untitled.svg";
import Menu from "../assets/icons/menu.svg";
import Close from "../assets/icons/close.svg";
import "../styles/header.css";

export default function Header() {
    const [showMobileMenu, setShowMobileMenu] = useState(false);

    // Trava a rolagem da página enquanto o menu mobile está aberto
    useEffect(() => {
        document.documentElement.style.overflow = showMobileMenu ? "hidden" : "";
        return () => {
            document.documentElement.style.overflow = "";
        };
    }, [showMobileMenu]);

    const closeMenu = () => setShowMobileMenu(false);

    return (
        <header className="site-header">
            <nav className="container py-sm flex items-center justify-between" aria-label="Principal">
                <img className="site-logo" src={Logo} alt="Logo DonaFrost" width={220} height={80} />

                <div className="desktop-only">
                    <ul className="flex gap-1">
                        {navLinks.map((link) => (
                            <li key={link.label}>
                                <a href={link.href}>{link.label}</a>
                            </li>
                        ))}
                    </ul>
                </div>

                <div className="desktop-only">
                    <div className="flex items-center">
                        <a className="reverse-color ml-lg" href="#">Login</a>
                        <span className="header-cta">
                            <Button text="Cadastre-se" />
                        </span>
                    </div>
                </div>

                <div className="mobile-menu">
                    {showMobileMenu ? (
                        <div className="mobile-menu-content">
                            <div className="container flex">
                                <ul>
                                    {navLinks.map((link) => (
                                        <li key={link.label}>
                                            <a href={link.href} onClick={closeMenu}>{link.label}</a>
                                        </li>
                                    ))}
                                    <li>
                                        <a className="reverse-color" href="#" onClick={closeMenu}>Login</a>
                                    </li>
                                </ul>
                                <button type="button" className="btn-wrapper" onClick={closeMenu} aria-label="Fechar menu">
                                    <img src={Close} alt="" width={24} height={24} />
                                </button>
                            </div>
                        </div>
                    ) : (
                        <button type="button" className="btn-wrapper" onClick={() => setShowMobileMenu(true)} aria-label="Abrir menu">
                            <img src={Menu} alt="" width={24} height={24} />
                        </button>
                    )}
                </div>
            </nav>
        </header>
    )
}
