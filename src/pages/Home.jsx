import React from 'react';
import './Home.css';
function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="hero-section" id="home">
        <div className="hero-content">
          <span className="eyebrow">YOUR HEALTH, OUR PRIORITY</span>

          <h1>
            Move Better.
            <span> Live Healthier.</span>
          </h1>

          <p>
            Professional physiotherapy and rehabilitation
            care to help you recover, regain strength,
            and live a pain-free life.
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="primary-button">
              Book an Appointment →
            </a>
            <a href="#services" className="secondary-button">
              Explore Services
            </a>
          </div>

          <div className="hero-features">
            <span>✓ Expert Care</span>
            <span>✓ Personal Treatment</span>
            <span>✓ Modern Facilities</span>
          </div>
        </div>

        <div className="hero-image">
          <img
            src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=900"
            alt="Healthcare professional"
          />
          <div className="image-card">
            <span>♡</span>
            <div>
              <strong>Your Recovery Matters</strong>
              <small>Care at every step</small>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section" id="services">
        <div className="section-heading">
          <span className="eyebrow">WHAT WE OFFER</span>
          <h2>Our Physiotherapy Services</h2>
          <p>Support for movement, recovery, and better living.</p>
        </div>

        <div className="services-grid">
          <article className="service-card">
            <div className="service-icon">🦴</div>
            <h3>Orthopedic Physiotherapy</h3>
            <p>Support for joint pain, muscle injuries, and mobility.</p>
          </article>

          <article className="service-card">
            <div className="service-icon">🏃</div>
            <h3>Sports Rehabilitation</h3>
            <p>Guided rehabilitation to support a safe return to activity.</p>
          </article>

          <article className="service-card">
            <div className="service-icon">🧘</div>
            <h3>Pain Management</h3>
            <p>Individualized care to help manage pain and improve movement.</p>
          </article>

          <article className="service-card">
            <div className="service-icon">💪</div>
            <h3>Physical Rehabilitation</h3>
            <p>Exercises and therapy to rebuild strength and function.</p>
          </article>
        </div>
      </section>

      {/* Experts Section */}
      <section className="experts-section" id="experts">
        <div className="section-heading">
          <span className="eyebrow">OUR TEAM</span>
          <h2>Meet Our Experts</h2>
          <p>Our sample team profiles demonstrate our care approach.</p>
        </div>

        <div className="experts-grid">
          <div className="expert-card">
            <img src="https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=500" alt="Sample physiotherapist" />
            <h3>Dr. Alex Morgan</h3>
            <p>Sample Physiotherapist Profile</p>
            <span>Orthopedic Rehabilitation</span>
          </div>

          <div className="expert-card">
            <img src="https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=500" alt="Sample healthcare professional" />
            <h3>Dr. Sarah Wilson</h3>
            <p>Sample Physiotherapist Profile</p>
            <span>Sports Rehabilitation</span>
          </div>

          <div className="expert-card">
            <img src="https://images.unsplash.com/photo-1594824476967-48c8b964273f?w=500" alt="Sample healthcare professional" />
            <h3>Dr. James Miller</h3>
            <p>Sample Physiotherapist Profile</p>
            <span>Physical Rehabilitation</span>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="testimonials-section" id="testimonials">
        <div className="section-heading">
          <span className="eyebrow">PATIENT EXPERIENCES</span>
          <h2>Stories of Recovery</h2>
          <p>Illustrative sample patient testimonials.</p>
        </div>

        <div className="testimonial-grid">
          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"The personalized care made my rehabilitation journey easier."</p>
            <h4>Sample Patient 01</h4>
            <span>Illustrative testimonial</span>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"Regular progress monitoring helped me understand my recovery."</p>
            <h4>Sample Patient 02</h4>
            <span>Illustrative testimonial</span>
          </div>

          <div className="testimonial-card">
            <div className="stars">★★★★★</div>
            <p>"The professional guidance made my experience comfortable."</p>
            <h4>Sample Patient 03</h4>
            <span>Illustrative testimonial</span>
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="facilities-section" id="facilities">
        <div className="section-heading">
          <span className="eyebrow">OUR FACILITIES</span>
          <h2>A Comfortable Environment for Recovery</h2>
          <p>A welcoming rehabilitation environment for patient comfort.</p>
        </div>

        <div className="facilities-grid">
          <div className="facility-card">
            <span>🏥</span>
            <h3>Modern Treatment Rooms</h3>
            <p>Dedicated spaces for individual physiotherapy sessions.</p>
          </div>

          <div className="facility-card">
            <span>🏋️</span>
            <h3>Exercise Area</h3>
            <p>Space for supervised rehabilitation exercises.</p>
          </div>

          <div className="facility-card">
            <span>🧘</span>
            <h3>Recovery Space</h3>
            <p>A comfortable environment for recovery activities.</p>
          </div>

          <div className="facility-card">
            <span>🩺</span>
            <h3>Assessment Area</h3>
            <p>Space for patient assessment and progress monitoring.</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;