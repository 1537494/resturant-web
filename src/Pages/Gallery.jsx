
function Gallery() {
  const images = [
    {
      image: 'photo-1414235077428-338989a2e8c0',
      title: 'Fine Dining'
    },
    {
      image: 'photo-1559339352-11d035aa65de',
      title: 'Restaurant Interior'
    },
    {
      image: 'photo-1476224203421-9ac39bcb3327',
      title: 'Delicious Food'
    },
    {
      image: 'photo-1517248135467-4c7edcad34c4',
      title: 'Our Restaurant'
    },
    {
      image: 'photo-1547592180-85f173990554',
      title: 'Fresh Salad'
    },
    {
      image: 'photo-1515003197210-e0cd7184f8b5',
      title: 'Special Dishes'
    }
  ];

  return (
    <>
      <section className="page-intro">
        <span className="eyebrow">A TASTE OF HARVEST</span>
        <h1>
          A Little Look
          <br />
          <em>Around Our Table.</em>
        </h1>
        <p>
          Explore our delicious food, beautiful dining
          spaces and memorable moments.
        </p>
      </section>

      <section className="gallery-grid section">
        {images.map((item, index) => (
          <div className="gallery-item" key={index}>
            <img
              src={`https://images.unsplash.com/${item.image}?auto=format&fit=crop&w=900`}
              alt={item.title}
            />
            <span>{item.title}</span>
          </div>
        ))}
      </section>
    </>
  );
}

export default Gallery;
