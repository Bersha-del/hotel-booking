export default function Navbar() {
  return (
    <header className="navbar">
      <a className="brand" href="#home">OCEAN<span>VIEW</span></a>
      <nav aria-label="Main navigation">
        <a href="#home">Home</a>
        <a href="#rooms">Rooms</a>
        <a href="#services">Services</a>
        <a href="#booking">Book Now</a>
      </nav>
    </header>
  );
}
