function Services() {
  const services = [
    {
      id: 1,
      title: "Cleaning Services",
      description: "Professional cleaning to make your stay comfortable.",
      image:
        "https://images.unsplash.com/photo-1581578731548-c64695cc6952?w=800",
    },
    {
      id: 2,
      title: "Airport Transfers",
      description: "Convenient transport to and from your destination.",
      image:
        "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=800",
    },
    {
      id: 3,
      title: "Private Chef",
      description: "Enjoy delicious meals prepared specially for you.",
      image:
        "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800",
    },
    {
      id: 4,
      title: "Photography",
      description: "Capture your favourite travel memories professionally.",
      image:
        "https://images.unsplash.com/photo-1542038784456-1ea8e935640e?w=800",
    },
    {
      id: 5,
      title: "Wellness & Spa",
      description: "Relax and refresh with wellness and spa services.",
      image:
        "https://images.unsplash.com/photo-1540555700478-4be289fbecef?w=800",
    },
    {
      id: 6,
      title: "Local Guide",
      description: "Discover local places with an experienced guide.",
      image:
        "https://images.unsplash.com/photo-1527631746610-bca00a040d60?w=800",
    },
  ];

  return (
    <div className="category-page">

      <h1>Services</h1>

      <p className="category-page-subtitle">
        Make your trip easier with services designed for your stay
      </p>

      <div className="category-property-grid">
        {services.map((service) => (
          <div
            className="category-property-card"
            key={service.id}
          >
            <div className="category-property-image">
              <img
                src={service.image}
                alt={service.title}
              />
            </div>

            <h3>{service.title}</h3>

            <p>{service.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Services;