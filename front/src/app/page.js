import '../styles/home.css';

export default function Home() {
  return (
   <main className="holder">
        <div className="homeimg">
            <img src="img/flota eficaz.jpg" alt="flota eficaz"/>
        </div>
        <div className="columnas">
            <div className="bienvenidos">
                <h2>Bienvenidos</h2>
                <p>En Eficaz, nos dedicamos a ofrecer soluciones de transporte eficientes y confiables para satisfacer
                    las necesidades de nuestros clientes. Con una flota moderna y un equipo de profesionales
                    comprometidos, garantizamos un servicio de alta calidad en cada viaje.</p>
                <p>Estamos para servirle, queremos que desde el primer contacto, nuestros clientes sientan la
                    satisfacción de resolver agilmente y con un trato atento y cordial.</p>
            </div>
            <div className="testimonios">
                <h2>Testimonios</h2>
                <div class="testimonio">
                    <span class="cita">Son nuestro socio de confianza por años.</span>
                    <span className="autor">- Juan Pérez powgen.com</span>
                </div>
                <div className="testimonio">
                    <span className="cita">Puntualidad y profesionalismo inigualables.</span>
                    <span className="autor">- María Gómez matafuegosdicar.com</span>
                </div>
            </div>
        </div>
    </main>

  );
}
