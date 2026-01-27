import '@/styles/nosotros.css';

export const metadata = {
    title: 'Nosotros - Eficaz',
    description: 'Página de Nosotros de Eficaz',
};

export default function Home() {
    return (
        <main className="holder">
            <section className="historia">
                <h2>Historia</h2>
                <p>Eficaz fue fundado en 2010 con el objetivo de brindar servicios de distribución de paquetería en el AMBA,
                    Rosario, Mar del Plata. A lo largo de los años, hemos crecido y nos hemos adaptado a las
                    necesidades cambiantes del mercado, siempre manteniendo nuestro compromiso con la excelencia y la
                    satisfacción del cliente.</p>
                <p>Nuestro equipo está compuesto por distribuidores habilitados, capacitados y dedicados, que trabajan
                    incansablemente para garantizar que cada envío llegue a su destino de manera segura y puntual. Gracias a
                    nuestra flota moderna y a nuestras tecnologías avanzadas, podemos ofrecer soluciones de transporte
                    eficientes y personalizadas para cada cliente.</p>
            </section>

            <section className="staff">
                <h2>Staff</h2>
                <div className="personas">
                    <div className="persona">
                        <img src="img/Cristian Julian.jpg" width="75" alt="Cristian Julian" />
                        <h5>Cristian Julian</h5>
                        <h6>Gerente</h6>
                        <p>Con más de 20 años de experiencia en la industria del transporte, Cristian lidera nuestro equipo con
                            visión y dedicación.</p>
                    </div>
                    <div className="persona">
                        <img src="img/Josefina Bermudez.jpg" width="75" alt="Josefina" />
                        <h5>Josefina Bermudez</h5>
                        <h6>Secretaria</h6>
                        <p>Josefina atiende a nuestros clientes manejando habil y cordialmente nuestros canales (telefónico, correo, whatsapp, redes) y desempeña tareas administrativas.</p>
                    </div>
                    <div className="persona">
                        <img src="img/Federico Hock.jpg" width="75" alt="Federico" />
                        <h5>Federico Hock</h5>
                        <h6>Distribuidor senior</h6>
                        <p>Federico se desempeña desde los inicios de Eficaz, realiza los envíos de mayor envergadura y junto a Cristian planifican la distribución.</p>
                    </div>
                    <div className="persona">
                        <img src="img/Martin Bisagno.jpg" width="75" alt="Martin" />
                        <h5>Martín Bisagno</h5>
                        <h6>Distribuidor semisenior</h6>
                        <p>Martín distribuye exclusivamente en AMBA, se dedica a paquetería mediana, su puntualidad y comunicación es destacable.</p>
                    </div>
                    <div className="persona">
                        <img src="img/Ignacio Casullo.jpg" width="75" alt="Ignacio" />
                        <h5>Ignacio Casullo</h5>
                        <h6>Distribuidor junior</h6>
                        <p>Ignacio se dedica a distribución ágil, ambito AMBA, su coordinación y rapidez nos facilita entregas ultrarápidas, además de las entregas de menor tamaño.</p>
                    </div>
                </div>
            </section>
        </main>
    );
}
