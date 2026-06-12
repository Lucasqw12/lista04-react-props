// EX) - 14
import "./Post.css"

function Post({ img, titulo, autor, conteudo }) {

    return (
        <section className="post">

            <div className="post-header">
                <img className="profile" src={img} alt="Imagem do perfil" />
                <h1>{titulo}</h1>
            </div>

            <img 
                className="post-img"
                src={img}
                alt="Imagem do post"
            />

            <div className="post-content">
                <p>{conteudo}</p>
                <p className="autor">{autor}</p>
            </div>

        </section>
    )
}

export default Post