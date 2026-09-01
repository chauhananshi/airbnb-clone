import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";




// import { useState, useEffect } from "react";
// import { useNavigate } from "react-router-dom";
function Home() {
  const [liked, setLiked] = useState(() => {
    const savedLikes = localStorage.getItem("likedProperties");
    return savedLikes ? JSON.parse(savedLikes) : {};
  });

  const [showMore, setShowMore] = useState({});
  const [properties, setProperties] = useState([]);

  const navigate = useNavigate();

  
  useEffect(() => {
    console.log("Fetching properties...");

   // fetch("http://localhost:5000/api/properties")
   fetch(`${import.meta.env.VITE_API_URL}/api/properties`)
      .then((response) => {
        console.log("API status:", response.status);

        if (!response.ok) {
          throw new Error("Failed to fetch properties");
        }

        return response.json();
      })
      .then((data) => {
        console.log("Properties received:", data);
        console.log("First property:", data[0]);

        setProperties(data);
      })
      .catch((error) => {
        console.error("Properties fetch failed:", error);
      });
  }, []);

  
  const groupedProperties = properties.reduce((groups, property) => {
    if (!groups[property.city]) {
      groups[property.city] = [];
    }

    groups[property.city].push(property);

    return groups;
  }, {});

  return (
  <div className="home">

  {Object.entries(groupedProperties).map(
  ([city, cityProperties]) => {

    const visibleProperties = showMore[city]
      ? cityProperties
      : cityProperties.slice(0, 6);

    return (
      <div key={city} className="city-section">

        <h2>{city}</h2>

        <div className="property-row">

          {visibleProperties.map((property) => (
            <div
              className="property-card"
              key={property.id}
              onClick={() =>
                navigate(`/property/${property.id}`, {
                  state: { property },
                })
              }
            >
              <div className="property-image">

                <img
                  src={property.image}
                  alt={property.title}
                />


<button
  type="button"
  className="heart-button"
 onClick={(e) => {
  e.preventDefault();
  e.stopPropagation();

  console.log("HEART CLICKED");
  console.log("USER:", localStorage.getItem("user"));

  
  if (!localStorage.getItem("user")) {
    console.log("NOT LOGGED IN → LOGIN PAGE");
    navigate("/login");
    return;
  }

  
  const updatedLikes = {
    ...liked,
    [property.id]: !liked[property.id],
  };

  setLiked(updatedLikes);

  localStorage.setItem(
    "likedProperties",
    JSON.stringify(updatedLikes)
  );
}}
>
  {liked[property.id] ? "♥" : "♡"}
</button>







              </div>

              <h3>{property.title}</h3>

              <p>{property.description}</p>

              <p>
                ₹{property.price} night · ⭐ {property.rating}
              </p>
            </div>
          ))}



{cityProperties.length > 6 && !showMore[city] && (
  <button
    type="button"
    className="see-all-card"
    onClick={() =>
      setShowMore((prev) => ({
        ...prev,
        [city]: true,
      }))
    }
  >
    <div className="see-all-images">
      {cityProperties.slice(0, 3).map((property) => (
        <img
          key={property.id}
          src={property.image}
          alt=""
        />
      ))}
    </div>

    <span>See all</span>
  </button>
)}

        </div>

      </div>
    );
  }
)}

    </div> 
  );
}

export default Home;