export default async function ProductoItem(props) {
    const { image, name, details, description } = props;
    return (
        <div className="producto">
            <div className="imgproducto">
                <img src={image} alt="Imagen del producto" />
            </div>
            <div className="detalles">
                <h3>{name}</h3>
                <h4>{details}</h4>
                <div className="cuerpo-descripcion" dangerouslySetInnerHTML={{ __html: description }} />
            </div>
            {/* <hr /> */}
        </div>
    );
}