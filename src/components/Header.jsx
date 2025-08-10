import { NavLink } from "react-router-dom";

export function Header() {
  return (
    <nav className="navbar navbar-expand-md bg-primary fixed-top navbar-dark">
      <div className="container-fluid">
        <a href="#" className="navbar-brand">
          Karka Thamizha
        </a>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#menu">
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="menu">
          <ul className="navbar-nav me-auto mb-2">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">Home</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/topRated" className="nav-link">Top Rated</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/popular" className="nav-link">Popular</NavLink>
            </li>
          </ul>
          <form action="#">
            <input type="search" className="form-control" placeholder="search"></input>
          </form>
        </div>
      </div>

    </nav>
  )
}


