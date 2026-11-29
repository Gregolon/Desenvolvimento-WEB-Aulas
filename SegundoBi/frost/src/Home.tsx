import "./styles/utility.css";
import Header from "./sections/Header";
import Hero from "./sections/Hero";
import Solutions from "./sections/Solutions";
import Testimonials from "./sections/Testimonials";
import Pricing from "./sections/Pricing";
import Contact from "./sections/Contact";
import Footer from "./sections/Footer";

export default function Home() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Solutions />
                <Testimonials />
                <Pricing />
                <Contact />
            </main>
            <Footer />
        </>
    )
}
