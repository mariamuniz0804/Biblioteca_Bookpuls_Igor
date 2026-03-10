import Header from "../../components/Header/Header";
import Banner from "../../components/Banner/Banner.jsx";
import Cards from "../../components/Cards/Cards.jsx";
import 'bootstrap/dist/css/bootstrap.min.css';
import Titulo from "../../components/Titulo/Titulo.jsx";
import Button from "../../components/Button/Button.jsx";
import Footer from "../../components/Footer/Footer.jsx";


export default function Home() {
    return (
        <>
            <Header titulo="BOOKPLUS" />
            <Banner />
            <Titulo
                subtitulo="NOVIDADES"
                titulo="Destaques da Semana"
            />
            <div className="container mt-5">
                <div className="row g-4">
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="A Hipótese do Amor"
                            descricao="Ali Hazelwood"
                            imagem="/hipotese_amor.jpg"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Amor Teoricamente"
                            descricao="Ali Hazelwood"
                            imagem="/amor.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="É assim que acaba"
                            descricao="Colleen Hoover"
                            imagem="/e-assim-que-acaba.webp"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="A Mecânica do Amor"
                            descricao="Alexane Farol Foullmuth"
                            imagem="/mecanica.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Uma Farça de Amor em Espanha"
                            descricao="Ela Armas"
                            imagem="/amoremespanha.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Meu sol de Primavera"
                            descricao="Queren Ane"
                            imagem="/meusol.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="O verão que mudou a minha vida"
                            descricao="Jenny Han"
                            imagem="/verao.png"
                        />
                    </div>
                    <div className="col-6 col-md-4 col-lg-3">
                        <Cards
                            titulo="Amor em Jogo"
                            descricao="Elena Armas"
                            imagem="/jogo.png"
                        />
                    </div>
                    <Button texto="Ver catálogo completo" tipo="completo"/>


                </div>
            </div>
            <Footer />

        </>
    );
}