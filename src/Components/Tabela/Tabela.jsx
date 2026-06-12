// EX) - 17
import './Tabela.css'
function Tabela({ dados }) {

  return (
    <section className="tabela-container">

      <table className="tabela">

        <thead>
          <tr>
            <th>Nome</th>
            <th>Idade</th>
            <th>Cidade</th>
          </tr>
        </thead>

        <tbody>

          {dados.map((pessoa, index) => (

            <tr key={index}>
              <td>{pessoa.nome}</td>
              <td>{pessoa.idade}</td>
              <td>{pessoa.cidade}</td>
            </tr>

          ))}

        </tbody>

      </table>

    </section>
  )
}

export default Tabela