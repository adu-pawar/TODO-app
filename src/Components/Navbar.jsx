import "./Navbar.css"

function Navbar() {
  return (
    <>
  <nav className="navbar">
  <div className="nav-logo">TODO List</div>

  {/* <ul className="nav-links">
    <li><a href="#home">Home</a></li>
    <li><a href="#about">About</a></li>
    <li><a href="#services">Services</a></li>
    <li><a href="#projects">Projects</a></li>
    <li><a href="#contact">Contact</a></li>
  </ul> */}

  <button className="nav-btn">Add TODO</button>
</nav>
    </>
  )
}

export default Navbar