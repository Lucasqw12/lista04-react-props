// EX 12 - Lista 04
import './Cardproduto.css'

function Cardproduto({img, nome, preco, descricao}) {
    return (  
        <>
        <section className='card'>
            <img src={img} alt="desodorante" />
            <h1>Vende-se</h1>
            <p>{nome}</p>
            <p>{descricao}</p>
            <p>R$: {preco}</p>
        </section>
        
        </>
    )
}

export default Cardproduto
