// EX 16 - Lista 04
import "./CardImagem.css"

function CardImagem({ img, titulo, descricao }) {

    return (
        <section className="card-imagem">

            <img 
                className="card-img"
                src={img}
                alt={titulo}
            />

            <div className="card-content">
                <h2>{titulo}</h2>
                <p>{descricao}</p>
            </div>

        </section>
    )
}

export default CardImagem