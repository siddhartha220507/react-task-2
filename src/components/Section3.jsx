import React from 'react';

const section3 = () => {
  return (
    <section className="services-grid-container">
      
      <div className="grid-item text-card">
        <span className="badge">Services</span>
        <h2>Explore our full range of coaching, training, and tennis experiences. From first serve to match point — we've got the right program for you.</h2>
        <button className="explore-btn">Explore More ↗</button>
      </div>

      <div className="grid-item image-card-big">
        <span className="glass-badge">Training Programs</span>
        <div className="card-footer">
          <h3>Programs designed for all ages and abilities.</h3>
          <div className="arrow-circle">↗</div>
        </div>
      </div>

      <div className="grid-item right-column">
        <div className="image-card-small">
          <span className="glass-badge">Court Access</span>
          <h3>Hourly Court Rental</h3>
        </div>
        <p className="small-desc">
          Step into a space built for players — to grow, compete, and thrive.
        </p>
        <div className="slider-arrows">
          <button className="arrow">←</button>
          <button className="arrow">→</button>
        </div>
      </div>

    </section>
  );
};

export default section3