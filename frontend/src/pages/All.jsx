// function All() {
//   return (
//     <div>
//       <h1>All</h1>
//     </div>
//   );
// }

// export default All;







import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function All() {
  const [properties, setProperties] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    //fetch("http://localhost:5000/api/properties")
    fetch(`${import.meta.env.VITE_API_URL}/api/properties`)
      .then((response) => response.json())
      .then((data) => {
        setProperties(data);
      })
      .catch((error) => {
        console.error("Properties fetch failed:", error);
      });
  }, []);

  return (
    <div className="category-page">

      <h1>Explore everything</h1>

      <p className="category-page-subtitle">
        Discover stays, experiences and services for your next trip
      </p>

      <div className="category-property-grid">
        {properties.slice(0, 12).map((property) => (
          <div
            className="category-property-card"
            key={property.id}
            onClick={() =>
              navigate(`/property/${property.id}`, {
                state: { property },
              })
            }
          >
            <div className="category-property-image">
              <img
                src={property.image}
                alt={property.title}
              />
            </div>

            <h3>{property.title}</h3>

            <p>{property.city}</p>

            <p>
              ₹{property.price} night · ⭐ {property.rating}
            </p>
          </div>
        ))}
      </div>

      {properties.length === 0 && (
        <div className="category-empty">
          <h2>No properties available</h2>
          <p>Please try again later.</p>
        </div>
      )}

    </div>
  );
}

export default All;