
function About() {
  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">OUR STORY</span>
        <h1>
          Rooted in Good Food.
          <br />
          <em>Made for Good Company.</em>
        </h1>
        <p>
          A neighbourhood kitchen with a love for
          seasonal ingredients and honest cooking.
        </p>
      </section>

      <section className="about-feature section">
        <img
          src="https://images.unsplash.com/photo-1559339352-11d035aa65de?w=1000"
          alt="Restaurant interior"
        />

        <div>
          <span className="eyebrow">A TABLE FOR EVERYONE</span>
          <h2>
            More Than a Meal.
            <br />
            <em>A Place to Belong.</em>
          </h2>

          <p>
            Harvest Table began with a simple idea:
            bring people together over food that feels
            thoughtful, generous and full of life.
          </p>

          <p>
            We work with seasonal produce and trusted
            suppliers, letting great ingredients take
            the lead.
          </p>
        </div>
      </section>

      <section className="values section section-muted">
        <div className="section-heading">
          <h2>Our Kind of Good.</h2>
        </div>

        <div className="value-grid">
          <div>
            <span>01</span>
            <h3>Seasonal First</h3>
            <p>
              We follow the seasons and use fresh,
              local ingredients.
            </p>
          </div>

          <div>
            <span>02</span>
            <h3>Made With Care</h3>
            <p>
              Every plate is prepared with attention,
              patience and creativity.
            </p>
          </div>

          <div>
            <span>03</span>
            <h3>Come As You Are</h3>
            <p>
              Warm hospitality and room for everyone
              at the table.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

export default About;
