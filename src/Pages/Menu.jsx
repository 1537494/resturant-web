
function Menu() {

  const categories = [
    "All",
    "Breakfast",
    "Lunch",
    "Dinner",
    "Desserts"
  ];

  const dishes = [
    {
      name: "Avocado Toast",
      price: "$12",
      category: "Breakfast",
      image: "photo-1525351484163-7529414344d8"
    },
    {
      name: "Fresh Garden Salad",
      price: "$14",
      category: "Lunch",
      image: "photo-1512621776951-a57141f2eefd"
    },
    {
      name: "Grilled Chicken",
      price: "$18",
      category: "Dinner",
      image: "photo-1532550907401-a500c9a57435"
    },
    {
      name: "Chocolate Dessert",
      price: "$10",
      category: "Desserts",
      image: "photo-1578985545062-69928b1d9587"
    }
  ];

  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">FRESH & SEASONAL</span>

        <h1>
          A Menu Made to
          <br />
          <em>Bring You Back.</em>
        </h1>

        <p>
          Delicious food prepared with fresh ingredients
          and traditional flavours.
        </p>
      </section>

      <section className="menu-section section">

        <div className="filter-row">
          {categories.map(item => (
            <button
              key={item}
              className={item === "All" ? "filter active" : "filter"}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {dishes.map((dish, index) => (
            <div className="dish-card" key={index}>

              <img
                src={`https://images.unsplash.com/${dish.image}?auto=format&fit=crop&w=650`}
                alt={dish.name}
              />

              <div className="dish-info">

                <div className="dish-title">
                  <h3>{dish.name}</h3>
                  <b>{dish.price}</b>
                </div>

                <p>
                  Fresh ingredients and carefully
                  prepared flavours.
                </p>

                <span className="dish-type">
                  {dish.category}
                </span>

              </div>
            </div>
          ))}
        </div>

      </section>
    </>
  );
}

export default Menu;
