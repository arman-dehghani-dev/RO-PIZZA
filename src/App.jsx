import Footer from "./components/Footer/footer";
import Header from "./components/Header/header";
import Hero from "./components/Hero/hero";
import Menu from "./components/Menu/menu";
import "./styles/global.css";

function App() {
    return (
        <>
            <Header />
            <main>
                <Hero />
                <Menu />
            </main>
            <Footer />
        </>
    );
}

export default App;
