export default async function NovedadItem(props) {
    const { title, subtitle, image, body } = props;
    return (
        <div className="novedades">
            <h3>{title}</h3>
            <h4>{subtitle}</h4>
            <img src={image} alt="Imagen de la novedad" />
            <div dangerouslySetInnerHTML={{ __html: body }} />
            <hr />
        </div>
    );
}
