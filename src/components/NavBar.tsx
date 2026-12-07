import { NavLink } from 'react-router-dom'

function NavBar() {
  return (
    <header className="navbar">
      <NavLink to="/" className="brand">
        <span className="shape triangle">△</span>
        <span className="shape circle">○</span>
        <span className="shape cross">✕</span>
        <span className="shape square">□</span>
        <span className="brand-text">PlayStation</span>
      </NavLink>
      <nav className="nav-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/inventor">Inventor</NavLink>
        <NavLink to="/importance">Importance</NavLink>
      </nav>
    </header>
  )
}

export default NavBar
