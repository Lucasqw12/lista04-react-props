// EX) - 20 

import Header from "./Header"
import Main from "./Main"
import Footer from "./Footer"

import "./Layout.css"

function Layout({ titulo, conteudo, rodape }) {

    return (

        <section className="layout">

            <Header titulo={titulo} />

            <Main conteudo={conteudo} />

            <Footer rodape={rodape} />

        </section>

    )
}

export default Layout