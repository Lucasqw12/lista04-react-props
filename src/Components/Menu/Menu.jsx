// EX) - 19
import "./Menu.css"

function Menu({ itens }) {

    return (

        <nav className="menu">

            {itens.map((item, index) => (

                <a key={index} href="#">
                    {item}
                </a>

            ))}

        </nav>

    )
}

export default Menu