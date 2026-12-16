
function Footer() {
  return (
    <footer className="footer">

      <div className="footer-main">

        {/* Brand Section */}
        <div className="footer-brand-section">

          <a href="/" className="brand footer-brand">
            <span className="brand-mark">H</span>

            <span>
              HARVEST <i>TABLE</i>
            </span>
          </a>

          <p>
            Good food, good company, and a little
            more time around the table.
          </p>

        </div>

        {/* Quick Links */}
        <div>
          <h4>QUICK LINKS</h4>

          <ul>
            <li><a href="/">Home</a></li>
            <li><a href="/about">About Us</a></li>
            <li><a href="/menu">Our Menu</a></li>
            <li><a href="/gallery">Gallery</a></li>
            <li><a href="/contact">Contact</a></li>
          </ul>
        </div>

        {/* Opening Hours */}
        <div>
          <h4>OPENING HOURS</h4>

          <p>
            Monday - Sunday
            <br />
            12:00 PM - 11:00 PM
          </p>

          <p>
            Friday
            <br />
            01:00 PM - 11:00 PM
          </p>
        </div>

        {/* Contact */}
        <div>
          <h4>GET IN TOUCH</h4>

          <p>
            24 Garden Lane
            <br />
            Karachi, Pakistan
          </p>

          <p>
            +92 300 123 4567
            <br />
            hello@harvesttable.com
          </p>
        </div>

      </div>

      {/* Bottom Footer */}
      <div className="footer-bottom">

        <span>
          © 2026 Harvest Table. All rights reserved.
        </span>

        <span>
          Made for memorable meals.
        </span>

      </div>

    </footer>
  );
}

export default Footer;
