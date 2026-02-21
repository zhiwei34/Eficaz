import '@/styles/contacto.css';

import ContactForm from "@/components/ContactForm";

export const metadata = {
    title: 'Contacto - Eficaz',
    description: 'Página de Contacto de Eficaz',
  };

export default function Contacto() {
    return (
        <main className="holder contacto">
            <div className="columna">
                <h2>Complete el siguiente formulario</h2>
                <ContactForm postUrl={`${process.env.API_BASE_URL}/api/contacto`}/>
            </div>

            <div className="columna datos">
                <h2>Otras vias de comunicación</h2>
            <p>También puede contactarse con nosotros usando los siguientes medios</p>
            <ul>
                <li>Teléfono: 4324-2388</li>
                <li>Email: contacto@eficaz.com.ar</li>
                <li>Facebook:</li>
                <li>Twitter:</li>
                <li>Instagram:</li>
            </ul>
        </div>

        </main>
    );
}
