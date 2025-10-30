import { Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
export default function Header(){
    const {isLoggedIn,username,isLoading,token} = useAuth()
    return(

    <nav className="navbar navbar-expand-lg navbar-light bg-light py-3 border-bottom">
        <div className="container">
            <a className="navbar-brand fw-bold" href="/">My Creative Corner</a>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav">
                <span className="navbar-toggler-icon"></span>
            </button>
            <div className="collapse navbar-collapse" id="navbarNav">
                <ul className="navbar-nav ms-auto">
                    <li className="nav-item"><a className="nav-link active" href="#">Home</a></li>
                    <li className="nav-item"><a className="nav-link" href="#">About</a></li>
                    <li className="nav-item"><Link className="nav-link" to= {isLoggedIn ? "/login" : "/manage"}>{isLoggedIn ? "Welcome "+username : "Login"}</Link></li>
                </ul>
                <form className="d-flex ms-lg-3">
                    <input className="form-control me-2" type="search" placeholder="Search articles..." aria-label="Search" />
                    <button className="btn btn-outline-primary" type="submit">Search</button>
                </form>
            </div>
        </div>
    </nav>
);
}
