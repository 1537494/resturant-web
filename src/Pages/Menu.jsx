

function Menu() {
  const [category, setCategory] = useState('All');

  const dishes = [
    {
      name: 'Special Pasta',
      category: 'Main Course',
      price: '$18',
      image: 'photo-1476224203421-9ac39bcb3327'
    },
    {
      name: 'Italian Pizza',
      category: 'Main Course',
      price: '$16',
      image: 'photo-1565299624946-b28f40a0ae38'
    },
    {
      name: 'Fresh Salad',
      category: 'Starters',
      price: '$12',
      image: 'photo-1547592180-85f173990554'
    },
    {
      name: 'Grilled Chicken',
      category: 'Main Course',
      price: '$22',
      image: 'photo-1532550907401-a500c9a57435'
    },
    {
      name: 'Chocolate Cake',
      category: 'Desserts',
      price: '$10',
      image: 'photo-1578985545062-69928b1d9587'
    },
    {
      name: 'Berry Dessert',
      category: 'Desserts',
      price: '$11',
      image: 'photo-1488477181946-6428a0291777'
    }
  ];

  const categories = [
    'All',
    'Starters',
    'Main Course',
    'Desserts'
  ];

  const filteredDishes =
    category === 'All'
      ? dishes
      : dishes.filter(item => item.category === category);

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
              className={category === item ? 'filter active' : 'filter'}
              onClick={() => setCategory(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <div className="dish-grid">
          {filteredDishes.map((dish, index) => (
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
