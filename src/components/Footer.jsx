import React from "react";
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-about">
          <h2>Physio<span>Care</span></h2>
          <p>
            We provide professional physiotherapy and
            rehabilitation services to help you live a
            healthy, active and pain-free life.
          </p>
        </div>

        <div className="footer-links">
          <h3>Quick Links</h3>
          <a href="/">Home</a>
          <a href="/about">About Us</a>
          <a href="/contact">Contact Us</a>
        </div>

        <div className="footer-services">
          <h3>Our Services</h3>
          <a href="#">Physical Therapy</a>
          <a href="#">Sports Injury</a>
          <a href="#">Pain Management</a>
          <a href="#">Rehabilitation</a>
        </div>

        <div className="footer-contact">
          <h3>Contact Us</h3>
          <p>📍 Your Center Address</p>
          <p>📞 +91 9876543210</p>
          <p>✉️ info@physiocare.com</p>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © {new Date().getFullYear()} PhysioCare.
          All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}

export default Footer;
