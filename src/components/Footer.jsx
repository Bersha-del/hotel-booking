export default function Footer() {
  return (
    <footer className="footer">
      <div>
        <a className="brand footer-brand" href="#home">OCEAN<span>VIEW</span></a>
        <p>A quieter kind of getaway.</p>
      </div>
      <div className="footer-contact">
        <p>CONTACT</p>
        <a href="mailto:hello@oceanview.example">hello@oceanview.example</a>
        <span>+91 00000 00000</span>
      </div>
      <small>© {new Date().getFullYear()} OceanView Hotel. Demo website.</small>
    </footer>
  );
}
