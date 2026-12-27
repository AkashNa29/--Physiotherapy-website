import { useState } from "react";
import "./Booking.css";

function Booking() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    service: "",
    date: "",
    time: "",
    message: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Your appointment request has been submitted!");

    console.log(formData);
  };

  return (
    <section className="booking-section">
      <div className="booking-container">

        <div className="booking-info">
          <span>BOOK YOUR VISIT</span>
          <h1>Schedule Your Physiotherapy Appointment</h1>
          <p>
            Take the first step towards a healthier,
            pain-free life. Book your appointment today.
          </p>

          <h3>Why Choose PhysioCare?</h3>
          <ul>
            <li>✓ Experienced Physiotherapists</li>
            <li>✓ Personalized Treatment Plans</li>
            <li>✓ Modern Rehabilitation Facilities</li>
            <li>✓ Patient-Focused Care</li>
          </ul>
        </div>

        <div className="booking-form">
          <h2>Book Appointment</h2>
          <p>Fill in your details below.</p>

          <form onSubmit={handleSubmit}>

            <input
              type="text"
              name="name"
              placeholder="Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select Treatment</option>
              <option value="Back Pain">Back Pain Treatment</option>
              <option value="Sports Injury">Sports Injury</option>
              <option value="Neck Pain">Neck Pain Treatment</option>
              <option value="Joint Pain">Joint Pain Treatment</option>
              <option value="Rehabilitation">Rehabilitation</option>
            </select>

            <div className="booking-row">
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                min={new Date().toISOString().split("T")[0]}
                required
              />

              <input
                type="time"
                name="time"
                value={formData.time}
                onChange={handleChange}
                required
              />
            </div>

            <textarea
              name="message"
              placeholder="Describe your problem (Optional)"
              value={formData.message}
              onChange={handleChange}
              rows="4"
            />

            <button type="submit">
              Confirm Appointment →
            </button>

          </form>
        </div>

      </div>
    </section>
  );
}

export default Booking;