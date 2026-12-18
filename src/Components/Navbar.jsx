function Navbar() {


  return(

    <header className="header">
  <div className="nav-wrap">

    <a href="/" className="brand">
      <span className="brand-mark">H</span>
      <span>
        HARVEST <i>TABLE</i>
      </span>
    </a>

    <nav className="nav-links">
      <a href="/">Home</a>
      <a href="/about">About</a>
      <a href="/menu">Menu</a>
      <a href="/gallery">Gallery</a>
      <a href="/contact">Contact</a>
      <a href="/contact" className="nav-book">
        Book a Table <span>↗</span>
      </a>
    </nav>

  </div>
</header>

  )
}


export default Navbar;