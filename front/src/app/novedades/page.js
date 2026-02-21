import NovedadItem from "@/components/NovedadItem";

export const metadata = {
    title: 'Novedades - Eficaz',
    description: 'Página de Novedades de Eficaz',
};

export default async function Novedades() {

    const data = await fetch(`${process.env.API_BASE_URL}/api/novedades`, { cache: 'no-store' });

    const novedades = await data.json();

    return (
        <section className="holder">
            <h2>Novedades</h2>

            {novedades.map(item => <NovedadItem key={item.id} title={item.titulo} subtitle={item.subtitulo} imagen={item.imagen} body={item.cuerpo} />)}

            {/* <NovedadItem title="Novedad 1" subtitle="Subtítulo de la novedad 1" image="https://dummyimage.com/600x400/000/fff" body="lorem ipsum dolor sit amet consectetur adipisicing elit. Eius ea alias esse voluptatem nobis iusto libero, nesciunt, animi asperiores saepe est at id maxime nulla cum voluptas explicabo illum dolor." />
            <NovedadItem title="Novedad 2" subtitle="Subtítulo de la novedad 2" image="https://dummyimage.com/600x400/000/fff" body="lorem ipsum dolor sit amet consectetur adipisicing elit. Eius ea alias esse voluptatem nobis iusto libero, nesciunt, animi asperiores saepe est at id maxime nulla cum voluptas explicabo illum dolor." />
            <NovedadItem title="Novedad 3" subtitle="Subtítulo de la novedad 3" image="https://dummyimage.com/600x400/000/fff" body="lorem ipsum dolor sit amet consectetur adipisicing elit. Eius ea alias esse voluptatem nobis iusto libero, nesciunt, animi asperiores saepe est at id maxime nulla cum voluptas explicabo illum dolor." /> */}


        </section>
    )
}

