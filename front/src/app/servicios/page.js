export const metadata = {
    title: 'Servicios - Eficaz',
    description: 'Página de Servicios de Eficaz',
};

export default function Home() {
    return (
        <main className="holder">
            <h2>Servicios</h2>
            <div className="servicio">
                <img src="img/puerta a puerta.jpg" alt="puerta a puerta" />
                <div className="info">
                    <h4>Servicio puerta a puerta</h4>
                    <p>Ofrecemos un servicio de recolección y entrega de paquetes directamente en la puerta de su hogar u oficina, garantizando comodidad y seguridad.</p>
                </div>
            </div>
            <div className="servicio">
                <img src="img/servicio postal.jpg" alt="servicio postal"/>
                    <div className="info">
                        <h4>Servicio postal</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Necessitatibus obcaecati nisi expedita odio enim fuga numquam officia esse quasi a adipisci, corporis tenetur sequi quo molestiae recusandae? Numquam, maiores distinctio?</p>
                    </div>
            </div>
            <div className="servicio">
                <img src="img/equipamiento industrial.jpg" alt="equipamiento industrial"/>
                    <div className="info">
                        <h4>Traslado de equipamiento industrial</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Repudiandae saepe eveniet ipsum amet quis accusamus cum eius nobis placeat ea obcaecati quibusdam modi cupiditate earum, rem id, suscipit animi labore?</p>
                    </div>
            </div>
            <div className="servicio">
                <img src="img/equipam alta precision.jpg" alt="equipam alta precision"/>
                    <div className="info">
                        <h4>Traslado de equipamiento de alta precisión</h4>
                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Excepturi, ad odit! Sit voluptatem doloribus saepe repellat minus provident magnam temporibus. At beatae perspiciatis ipsam minima impedit molestias odio rerum. Adipisci?</p>
                    </div>
            </div>
        </main>
    );
}
