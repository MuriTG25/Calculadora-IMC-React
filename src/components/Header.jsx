import { Link, NavLink } from "react-router-dom";

export function Header({ children }) {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-dark px-4">
            <div className="collapse navbar-collapse justify-content-center" id="menu">
                <ul className="navbar-nav">

                    <li className="nav-item">
                        <NavLink className="nav-link" to="/">Início</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/conteudo">Conteúdo</NavLink>
                    </li>
                    <li className="nav-item">
                        <NavLink className="nav-link" to="/sobre">Sobre</NavLink>
                    </li>
                </ul>
            </div>
        </nav>
    );
}