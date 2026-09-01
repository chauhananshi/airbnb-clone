

import { useLocation, useNavigate } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

function PropertyDetails() {
  const location = useLocation();
  const navigate = useNavigate();

  const property = location.state?.property;

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [guests, setGuests] = useState(1);
  const [message, setMessage] = useState("");

  if (!property) {
    return (
      <div className="property-not-found">
        <h2>Property not found</h2>
        <button onClick={() => navigate("/")}>
          Go Home
        </button>
      </div>
    );
  }

  const handleReserve = async () => {
    try {
      
      const user = JSON.parse(localStorage.getItem("user"));

      if (!user) {
        alert("Please login first");
        navigate("/login");
        return;
      }

      if (!checkIn || !checkOut) {
        setMessage("Please select check-in and check-out dates");
        return;
      }

      if (guests < 1) {
        setMessage("Guests must be at least 1");
        return;
      }



      console.log("BOOKING DATA:", {
  user_id: user.id,
  property_id: property.id,
  check_in: checkIn,
  check_out: checkOut,
  guests: guests
});

      const response = await axios.post(
       `${import.meta.env.VITE_API_URL}/api/bookings`,
       
        {
          user_id: user.id,
          property_id: property.id,
          check_in: checkIn,
          check_out: checkOut,
          guests: guests
        }
      );

      setMessage(response.data.message);

      alert("Booking successful!");

    } catch (error) {
      console.error("Booking error:", error);

      setMessage(
        error.response?.data?.message ||
        "Booking failed"
      );
    }
  };

  return (
    <div className="property-details">

      <button
        className="back-button"
        onClick={() => navigate(-1)}
      >
        ← Back
      </button>

      <div className="details-image">
        <img
          src={property.image}
          alt={property.title}
        />
      </div>

      <div className="details-content">

        <h1>{property.title}</h1>

        <p>📍 {property.description}</p>

        <p>⭐ {property.rating} rating</p>

        <h2>₹{property.price} night</h2>

        <div className="booking-form">

          <h3>Reserve this property</h3>

          <label>Check-in</label>

          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
          />

          <label>Check-out</label>

          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
          />

          <label>Guests</label>

          <input
            type="number"
            min="1"
            value={guests}
            onChange={(e) => setGuests(Number(e.target.value))}
          />

          <button
            className="reserve-button"
            onClick={handleReserve}
          >
            Reserve
          </button>

          {message && (
            <p>{message}</p>
          )}

        </div>

      </div>

    </div>
  );
}

export default PropertyDetails;