export const metadata = {
    title: 'Galería - Eficaz',
    description: 'Página de Galería de Eficaz',
};

export default function Home() {
    return (
        <main className="holder">
        <h2>Galería</h2>
        <section className="galeria">
            <img src="img/generador.jpg" alt="gal img01"/>
            <img src="img/paquete1.jpg" alt="gal img02"/>
            <img src="img/martillo mec.jpg" alt="gal img03"/>
            <img src="img/rodillo.jpg" alt="gal img04"/>
            <img src="img/precision1.jpg" alt="gal img05"/>
            <img src="img/precision2.jpg" alt="gal img06"/>
            <img src="img/precision3.jpg" alt="gal img07"/>
        </section>
    </main>
    );
}

