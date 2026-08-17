function CitySection({ city, properties }) {
  return (
    <section className="city-section">

      <h2>{city} →</h2>

      <div className="city-properties">
        {properties.map((property) => (
          <div className="city-property-card" key={property.id}>

            <div className="city-property-image">
              <img
                src={property.image}
                alt={property.title}
              />

              <button className="heart-button">
                ♡
              </button>
            </div>

            <h3>{property.title}</h3>

            <p>{property.description}</p>

            <p>
              ₹{property.price} night · ⭐ {property.rating}
            </p>

          </div>
        ))}
      </div>

    </section>
  );
}

export default CitySection;