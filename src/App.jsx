import Navbar from './components/Navbar.jsx';
import Home from './components/Home.jsx';
import Rooms from './components/Rooms.jsx';
import Services from './components/Services.jsx';
import Booking from './components/Booking.jsx';
import Footer from './components/Footer.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Home />
        <Rooms />
        <Services />
        <Booking />
      </main>
      <Footer />
    </>
  );
}
