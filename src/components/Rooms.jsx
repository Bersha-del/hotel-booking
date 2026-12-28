const rooms = [
  {
    name: 'Ocean Deluxe',
    price: '₹4,500',
    detail: 'A peaceful room with a beautiful ocean-inspired view.',
    image: 'https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Coastal Suite',
    price: '₹6,500',
    detail: 'Extra space and comfort for a relaxing stay.',
    image: 'https://images.unsplash.com/photo-1590490360182-c33d57733427?auto=format&fit=crop&w=900&q=85'
  },
  {
    name: 'Family Retreat',
    price: '₹8,000',
    detail: 'A welcoming stay with room for the whole family.',
    image: 'https://images.unsplash.com/photo-1566665797739-1674de7a421a?auto=format&fit=crop&w=900&q=85'
  }
];

export default function Rooms() {
  return (
    <section className="section rooms-section" id="rooms">
      <div className="section-heading">
        <p className="eyebrow">STAY YOUR WAY</p>
        <h2>Rooms & <em>Suites</em></h2>
        <p>Find the space that feels just right for your getaway.</p>
      </div>
      <div className="room-grid">
        {rooms.map((room) => (
          <article className="room-card" key={room.name}>
            <img src={room.image} alt={room.name} />
            <div className="room-info">
              <div className="room-title-row">
                <h3>{room.name}</h3>
                <span>{room.price}<small> / night</small></span>
              </div>
              <p>{room.detail}</p>
              <a href="#booking" className="text-link">Book this room ↗</a>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
