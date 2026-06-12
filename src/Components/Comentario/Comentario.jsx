// Ex 15 - Lista 04
import "./Comentario.css"

function Comentario({ img, usuario, comentario }) {
    
    return (
        <section className="comentario">

            <img 
                className="comentario-profile"
                src={img} 
                alt="Foto do usuário" 
            />

            <div className="comentario-content">
                <h3>{usuario}</h3>
                <p>{comentario}</p>
            </div>

        </section>
    )
}

export default Comentario