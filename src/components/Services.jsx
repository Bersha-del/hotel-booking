const services = [
  ['01', 'Ocean-side dining', 'Fresh and delicious meals in a relaxing setting.'],
  ['02', 'Swimming pool', 'Take a refreshing break during your stay.'],
  ['03', 'Wellness', 'Make time to slow down and recharge.'],
  ['04', 'Free Wi-Fi', 'Stay connected whenever you need to.'],
  ['05', 'Room service', 'Enjoy thoughtful service from the comfort of your room.'],
  ['06', 'Travel desk', 'Get help planning local experiences.']
];

export default function Services() {
  return (
    <section className="section services-section" id="services">
      <div className="section-heading">
        <p className="eyebrow">THE OCEANVIEW EXPERIENCE</p>
        <h2>Made for <em>unwinding.</em></h2>
        <p>Little comforts that make your stay feel special.</p>
      </div>
      <div className="service-grid">
        {services.map(([number, title, description]) => (
          <article className="service-card" key={number}>
            <span>{number}</span>
            <h3>{title}</h3>
            <p>{description}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
