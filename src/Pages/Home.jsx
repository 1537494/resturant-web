
function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-content">
          <span className="eyebrow">FRESH FROM OUR KITCHEN</span>

          <h1>
            Gather around <br />
            <em>something good.</em>
          </h1>

          <p>
            Seasonal ingredients. Thoughtful cooking.
            A welcoming place to enjoy every moment.
          </p>

          <div className="hero-actions">
            <a href="/menu" className="btn btn-light">
              Explore Our Menu →
            </a>

            <a href="/about" className="text-link">
              Our Story →
            </a>
          </div>
        </div>
      </section>

      <section className="welcome section">
        <div className="welcome-image">
          <img
            src="https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=900"
            alt="Restaurant dining"
          />
        </div>

        <div className="welcome-copy">
          <span className="eyebrow">A PLACE TO COME TOGETHER</span>

          <h2>
            Food tastes better <br />
            when it's <em>shared.</em>
          </h2>

          <p>
            At Harvest Table, we believe the best moments
            happen around a table. Our kitchen celebrates
            honest ingredients and seasonal flavours.
          </p>

          <a href="/about" className="under-link">
            A little about us →
          </a>
        </div>
      </section>

      <section className="featured section">
        <div className="section-heading">
          <h2>Our House Favourites</h2>
          <a href="/menu">View Full Menu →</a>
        </div>

        <div className="dish-grid">
          <div className="dish-card">
            <img
              src="https://images.unsplash.com/photo-1476224203421-9ac39bcb3327?w=600"
              alt="Pasta"
            />

            <div className="dish-info">
              <h3>Special Pasta</h3>
              <p>Fresh ingredients and delicious flavours.</p>
              <b>$18</b>
            </div>
          </div>

          <div className="dish-card">
            <img
              src="https://images.unsplash.com/photo-1547592180-85f173990554?w=600"
              alt="Salad"
            />

            <div className="dish-info">
              <h3>Fresh Garden Salad</h3>
              <p>Healthy, fresh and naturally delicious.</p>
              <b>$12</b>
            </div>
          </div>

          <div className="dish-card">
            <img
              src="https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600"
              alt="Pizza"
            />

            <div className="dish-info">
              <h3>Italian Pizza</h3>
              <p>Traditional pizza with fresh toppings.</p>
              <b>$16</b>
            </div>
          </div>
        </div>
      </section>

      <section className="quote-section">
        <h2>Simple Food. Beautifully Done.</h2>
        <p>Always worth sharing.</p>

        <a href="/contact" className="btn btn-light">
          Book Your Table →
        </a>
      </section>
    </>
  );
}

export default Home;
