import { useState } from "react";

function Experiences() {
  const [experiences] = useState([
    {
      id: 1,
      title: "Mountain Adventure",
      description: "Explore beautiful mountain views and local trails.",
      image:
        "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800",
    },
    {
      id: 2,
      title: "Beach Escape",
      description: "Relax by the sea and enjoy a peaceful getaway.",
      image:
        "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800",
    },
    {
      id: 3,
      title: "City Discovery",
      description: "Discover local culture, food and hidden places.",
      image:
        "https://images.unsplash.com/photo-1477959858617-67f85cf4f1df?w=800",
    },
    {
      id: 4,
      title: "Nature & Wildlife",
      description: "Experience nature and unforgettable outdoor moments.",
      image:
        "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=800",
    },
    {
      id: 5,
      title: "Food Experience",
      description: "Taste local dishes and discover new flavours.",
      image:
        "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800",
    },
    {
      id: 6,
      title: "Cultural Experience",
      description: "Connect with local traditions and communities.",
      image:
       "https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=800",
    },
  ]);

  return (
    <div className="category-page">

      <h1>Experiences</h1>

      <p className="category-page-subtitle">
        Discover unforgettable experiences hosted by locals
      </p>

      <div className="category-property-grid">
        {experiences.map((experience) => (
          <div
            className="category-property-card"
            key={experience.id}
          >
            <div className="category-property-image">
              <img
                src={experience.image}
                alt={experience.title}
              />
            </div>

            <h3>{experience.title}</h3>

            <p>{experience.description}</p>
          </div>
        ))}
      </div>

    </div>
  );
}

export default Experiences;