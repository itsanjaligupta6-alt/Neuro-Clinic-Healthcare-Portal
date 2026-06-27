function Footer() {
  return (
    <footer className="footer">

      <div className="footer-container">

        {/* About */}
        <div className="footer-column">
          <div className="footer-logo-section">

            <div className="logo-circle">
              LOGO
            </div>

            <h2 className="footer-logo">
              SHANKAR CHILD <br />
              NEURO CENTRE
            </h2>

          </div>

          <p>
            Dedicated to providing comprehensive neurological care and
            support for children, specializing in diagnosis, treatment,
            and management of pediatric neurological conditions.
          </p>

          <div className="social-icons">
            <a href="#">📷</a>
            <a href="#">💼</a>
            <a href="#">📘</a>
          </div>
        </div>

        {/* Quick Links */}
        <div className="footer-column">
          <h3>Quick Links</h3>

          <ul>
            <li><a href="#home">Home</a></li>
            <li><a href="#about">About</a></li>
            <li><a href="#contact">Contact</a></li>
            <li><a href="#services">Services</a></li>
            <li><a href="#mission">Mission & Vision</a></li>
            <li><a href="#franchise">Franchise</a></li>
            <li><a href="#faq">F.A.Q.</a></li>
          </ul>
        </div>

        {/* Services */}
        <div className="footer-column">
          <h3>Our Services</h3>

          <ul>
            <li>Neurological Disorders</li>
            <li>Developmental Delays</li>
            <li>Epilepsy Management</li>
            <li>Cerebral Palsy</li>
            <li>Learning Disabilities</li>
            <li>Rehabilitation Services</li>
          </ul>
        </div>

        {/* Contact */}
        <div className="footer-column">
          <h3>Contact Us</h3>

          <p>
            📍 A34 Sachivalaya Colony,
            Opposite Kendriya Vidyalaya Gate No. 2,
            Kankarbagh, Patna, Bihar 800020
          </p>

          <p>📞 +91 9304397530</p>

          <p>📞 +91 7050371718</p>

          <p>
            ✉️
            <a href="mailto:dhungelshankar3@gmail.com">
              {" "}dhungelshankar3@gmail.com
            </a>
          </p>

          <div className="quick-actions">
            <button>📅 Book Appointment</button>
            <button>📞 Call Now</button>
          </div>

          <div className="footer-map">
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3598.2472714264663!2d85.1413824!3d25.5966698!2m3!1f0!2f0!3f0!2m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed58fa5d207011%3A0x2db44da8bde3ff3e!2sKankarbagh%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin"
              title="Clinic Location"
              loading="lazy"
            ></iframe>
          </div>

        </div>

      </div>

      <div className="footer-bottom">
        © {new Date().getFullYear()} Shankar Child Neuro Centre.
        All Rights Reserved.
      </div>

    </footer>
  );
}

export default Footer;