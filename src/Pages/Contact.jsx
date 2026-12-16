


function Contact() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    e.target.reset();
  }

  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">WE'D LOVE TO SEE YOU</span>
        <h1>
          Your Table Is
          <br />
          <em>Waiting.</em>
        </h1>
        <p>
          Book your table or contact us for any
          questions and enquiries.
        </p>
      </section>

      <section className="contact-layout section">
        <div className="contact-details">
          <span className="eyebrow">FIND YOUR WAY HERE</span>
          <h2>Come On <em>In.</em></h2>

          <div className="detail-block">
            <h4>ADDRESS</h4>
            <p>
              24 Garden Lane
              <br />
              Karachi, Pakistan
            </p>
          </div>

          <div className="detail-block">
            <h4>OPENING HOURS</h4>
            <p>
              Monday - Sunday
              <br />
              12:00 PM - 11:00 PM
            </p>
          </div>

          <div className="detail-block">
            <h4>CONTACT</h4>
            <p>
              +92 300 123 4567
              <br />
              hello@harvesttable.com
            </p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <span className="eyebrow">GET IN TOUCH</span>
          <h2>Let's Make It <em>Happen.</em></h2>

          <div className="form-row">
            <label>
              Your Name
              <input
                type="text"
                name="name"
                placeholder="Full name"
                required
              />
            </label>

            <label>
              Email Address
              <input
                type="email"
                name="email"
                placeholder="Email address"
                required
              />
            </label>
          </div>

          <div className="form-row">
            <label>
              Phone Number
              <input
                type="tel"
                name="phone"
                placeholder="+92"
              />
            </label>

            <label>
              Number of Guests
              <select name="guests" required defaultValue="">
                <option value="" disabled>Select guests</option>
                <option>1 Guest</option>
                <option>2 Guests</option>
                <option>3 Guests</option>
                <option>4 Guests</option>
                <option>5 Guests</option>
                <option>6 Guests</option>
              </select>
            </label>
          </div>

          <label>
            Your Message
            <textarea
              name="message"
              rows="5"
              placeholder="Write your message..."
              required
            />
          </label>

          <button type="submit" className="btn btn-dark">
            Send Enquiry →
          </button>

          {submitted && (
            <p className="success-message">
              Thank you! Your enquiry has been submitted.
            </p>
          )}
        </form>
      </section>
    </>
  );
}

export default Contact;
