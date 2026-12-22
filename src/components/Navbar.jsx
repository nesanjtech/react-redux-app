import { NavLink } from "react-router-dom";

const links = [
    ['/', 'Home'],
    ['/todo', 'Todo'],
    ['/members', 'Members'],
    ['/counter', 'Counter'],
    ['/form', 'Register'],
    ['/users', 'User'],
];

const Navbar = () => {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark app-navbar">
        <div className="container">
            <NavLink className="navbar-brand fw-bold" to="/">MultiApps</NavLink>
            <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav" aria-controls="mainNav" aria-expanded="false" aria-label="Toggle navigation" >
                <span className="navbar-toggler-icon" />
            </button>
            <div className="collapse navbar-collapse" id="mainNav">
                <div className="navbar-nav ms-auto" >
                    {
                        links.map(([path, label]) => (
                            <NavLink key={path} to={path} end={path === '/'} className={({ isActive }) => `nav-link px-sm-2 ${isActive ? 'active' : ''}`} >{label}</NavLink>
                        ))
                    }
                </div>
            </div>
        </div>
    </nav>
  )
}

export default Navbar