
import React, { useState } from 'react';
import './Contact.css';

function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: ''
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    alert('Thank you! Your appointment request has been received.');

    setFormData({
      name: '',
      email: '',
      phone: '',
      service: '',
      message: ''
    });
  };

  return (
    <>
      {/* Contact Section */}
      <section className="contact-section" id="contact">
        <div className="section-heading">
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Book Your Appointment</h2>
          <p>
            Take the first step towards better movement
            and a healthier lifestyle.
          </p>
        </div>

        <div className="contact-container">

          <div className="contact-info">
            <h3>Contact Information</h3>

            <div className="contact-item">
              <span>📍</span>
              <div>
                <h4>Our Location</h4>
                <p>Visit our Physiotherapy Center</p>
              </div>
            </div>

            <div className="contact-item">
              <span>📞</span>
              <div>
                <h4>Phone Number</h4>
                <p>+91 98765 43210</p>
              </div>
            </div>

            <div className="contact-item">
              <span>✉️</span>
              <div>
                <h4>Email Address</h4>
                <p>info@physiocare.com</p>
              </div>
            </div>

            <div className="contact-item">
              <span>🕒</span>
              <div>
                <h4>Working Hours</h4>
                <p>Monday - Saturday</p>
                <p>9:00 AM - 7:00 PM</p>
              </div>
            </div>
          </div>

          <form className="appointment-form" onSubmit={handleSubmit}>
            <h3>Appointment Form</h3>

            <input
              type="text"
              name="name"
              placeholder="Your Full Name"
              value={formData.name}
              onChange={handleChange}
              required
            />

            <input
              type="email"
              name="email"
              placeholder="Your Email Address"
              value={formData.email}
              onChange={handleChange}
              required
            />

            <input
              type="tel"
              name="phone"
              placeholder="Your Phone Number"
              value={formData.phone}
              onChange={handleChange}
              required
            />

            <select
              name="service"
              value={formData.service}
              onChange={handleChange}
              required
            >
              <option value="">Select a Service</option>
              <option value="Orthopedic Physiotherapy">
                Orthopedic Physiotherapy
              </option>
              <option value="Sports Rehabilitation">
                Sports Rehabilitation
              </option>
              <option value="Pain Management">
                Pain Management
              </option>
              <option value="Physical Rehabilitation">
                Physical Rehabilitation
              </option>
            </select>

            <textarea
              name="message"
              placeholder="Tell us about your concern"
              rows="4"
              value={formData.message}
              onChange={handleChange}
            />

            <button type="submit" className="primary-button">
              Book Appointment →
            </button>
          </form>

        </div>
      </section>
    </>
  );
}

export default Contact;