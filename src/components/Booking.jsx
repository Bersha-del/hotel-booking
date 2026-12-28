import { useState } from 'react';

export default function Booking() {
  const [form, setForm] = useState({
    name: '', email: '', checkin: '', checkout: '', guests: '2'
  });
  const [message, setMessage] = useState('');

  function handleChange(event) {
    setForm({ ...form, [event.target.name]: event.target.value });
    setMessage('');
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (form.checkout <= form.checkin) {
      setMessage('Please choose a check-out date after your check-in date.');
      return;
    }

    setMessage(`Thank you, ${form.name}! Your booking request has been received. This demo does not save reservations yet.`);
  }

  return (
    <section className="booking-section" id="booking">
      <div className="booking-intro">
        <p className="eyebrow">YOUR ESCAPE STARTS HERE</p>
        <h2>Make room for<br /><em>something beautiful.</em></h2>
        <p>Send us your stay details and take the first step toward a refreshing break.</p>
      </div>
      <form className="booking-form" onSubmit={handleSubmit}>
        <label>
          Full name
          <input name="name" value={form.name} onChange={handleChange} placeholder="Your name" required />
        </label>
        <label>
          Email address
          <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="you@example.com" required />
        </label>
        <div className="form-row">
          <label>
            Check-in
            <input type="date" name="checkin" value={form.checkin} onChange={handleChange} required />
          </label>
          <label>
            Check-out
            <input type="date" name="checkout" value={form.checkout} onChange={handleChange} required />
          </label>
        </div>
        <label>
          Guests
          <select name="guests" value={form.guests} onChange={handleChange}>
            <option value="1">1 guest</option>
            <option value="2">2 guests</option>
            <option value="3">3 guests</option>
            <option value="4">4 guests</option>
            <option value="5">5 guests</option>
          </select>
        </label>
        <button className="button button-gold submit-button" type="submit">Send booking request</button>
        {message && <p className="form-message" role="status">{message}</p>}
        <p className="form-disclaimer">Demo form: requests are not sent to a hotel or stored in a database.</p>
      </form>
    </section>
  );
}
