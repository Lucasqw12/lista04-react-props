// Ex 18 - Lista 04
import "./Aluno.css"

function Aluno({ nome, nota }) {

    return (

        <section className="aluno">

            <h2>{nome}</h2>

            <p>Nota: {nota}</p>

            <p className={nota >= 7 ? "aprovado" : "reprovado"}>
                {nota >= 7 ? "Aprovado ✅" : "Reprovado ❌"}
            </p>

        </section>

    )
}

export default Aluno