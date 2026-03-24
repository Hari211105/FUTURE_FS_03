function Navbar() {
  return (
    <header className="nav-wrap">
      <a className="logo" href="#home">
        Glowline
      </a>
      <nav>
        <a href="#services">Services</a>
        <a href="#about">About</a>
        <a href="#reviews">Reviews</a>
        <a href="#contact">Contact</a>
      </nav>
    </header>
  );
}

export default Navbar;
