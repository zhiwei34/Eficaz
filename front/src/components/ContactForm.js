export default function ContactForm() {
    return (

        <>
            <form action="/contacto" method="POST" className="formulario">
                <p>
                    <label>Nombre</label>
                    <input type="text" name="nombre" />
                </p>
                <p>
                    <label>Correo</label>
                    <input type="email" name="email" />
                </p>
                <p>
                    <label>Teléfono</label>
                    <input type="tel" name="telefono" />
                </p>
                <p>
                    <label>Comentario</label>
                    <textarea name="comentario"></textarea>
                </p>
                <p className="centrar"><input type="submit" value="Enviar" /></p>
            </form>
        </>
    );
}