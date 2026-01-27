import '@/styles/productos.css';

import ProductoItem from '@/components/ProductoItem';

export const metadata = {
    title: 'Productos - Eficaz',
    description: 'Página de Productos de Eficaz',
};

export default function Productos() {
    return (
        <main className="holder">
            <section className="introduccion">
                <h2>Productos</h2>
                <p>En Eficaz, ofrecemos una variedad de productos diseñados para mejorar la eficiencia y seguridad en el transporte de mercancías. Nuestros productos incluyen sistemas de sujeción avanzados, embalajes personalizados y tecnología de seguimiento en tiempo real para garantizar que sus envíos lleguen a su destino de manera segura y puntual.
                </p>
            </section>

            <section className="productos">
                {/* <div className="productos"> */}
                    <div className="producto">
                        <ProductoItem image="https://dummyimage.com/332x328/000/fff" name="Nombre del producto 1" details="Detalles" description="Descripción del producto" />
                        <ProductoItem image="https://dummyimage.com/332x328/000/fff" name="Nombre del producto 2" details="Detalles" description="Descripción del producto" />
                        <ProductoItem image="https://dummyimage.com/332x328/000/fff" name="Nombre del producto 3" details="Detalles" description="Descripción del producto" />
                        <ProductoItem image="https://dummyimage.com/332x328/000/fff" name="Nombre del producto 4" details="Detalles" description="Descripción del producto" />
                    </div>
                {/* </div> */}

            </section>

        </main>
    );
}