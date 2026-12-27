import React from 'react';
import './About.css';
function About() {
  return (
    <>
      {/* About Section */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span className="eyebrow">ABOUT OUR CENTER</span>
          <h2>Helping You Get Back to Your Best</h2>
          <p>
            We are dedicated to providing compassionate
            physiotherapy and rehabilitation services
            focused on your individual recovery goals.
          </p>
        </div>

        <div className="about-grid">
          <div className="about-card">
            <span>01</span>
            <h3>Personalized Care</h3>
            <p>Treatment plans designed around individual needs.</p>
          </div>

          <div className="about-card">
            <span>02</span>
            <h3>Experienced Team</h3>
            <p>Professional guidance throughout your recovery.</p>
          </div>

          <div className="about-card">
            <span>03</span>
            <h3>Patient First</h3>
            <p>Your comfort, health, and progress matter to us.</p>
          </div>
        </div>
      </section>

      {/* Treatment Approaches */}
      <section className="approach-section" id="approach">
        <div className="section-heading">
          <span className="eyebrow">OUR APPROACH</span>
          <h2>Personalized Care for Better Recovery</h2>
          <p>
            We focus on understanding your needs and supporting
            your recovery through personalized rehabilitation.
          </p>
        </div>

        <div className="approach-grid">
          <div className="approach-card">
            <span>01</span>
            <h3>Patient Assessment</h3>
            <p>
              Understanding individual health conditions,
              movement difficulties and recovery goals.
            </p>
          </div>

          <div className="approach-card">
            <span>02</span>
            <h3>Personalized Treatment</h3>
            <p>
              Developing treatment plans based on individual
              needs and professional assessment.
            </p>
          </div>

          <div className="approach-card">
            <span>03</span>
            <h3>Recovery Monitoring</h3>
            <p>
              Monitoring progress and adjusting rehabilitation
              activities as needed.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;