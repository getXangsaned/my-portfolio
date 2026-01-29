export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-content">
          <div className="footer-section">
            <h3 className="footer-title">Michael Perry</h3>
            <p className="footer-description">
              UI/UX Designer • Virtual Assistant • Day Trader • Computer Science Graduate
            </p>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Quick Links</h4>
            <ul className="footer-links">
              <li><a href="#hero">Home</a></li>
              <li><a href="#projects">Projects</a></li>
              <li><a href="#about">About</a></li>
              {/* <li><a href="#testimonials">Testimonials</a></li> */}
            </ul>
          </div>

          <div className="footer-section">
            <h4 className="footer-section-title">Connect</h4>
            <ul className="footer-links">
              <li><a href="https://www.facebook.com/MikePerp/" target="_blank">Facebook</a></li>
              <li><a href="https://www.linkedin.com/in/michael-perry-68006828a/" target="_blank">LinkedIn</a></li>
              {/* <li><a href="https://twitter.com" target="_blank">Twitter</a></li> */}
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>&copy; {currentYear} Michael Perry. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
