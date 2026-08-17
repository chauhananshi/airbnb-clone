
const express = require("express");
const cors = require("cors");
require("dotenv").config();
const bcrypt = require("bcryptjs");
const pool = require("./config/db");

const app = express();

app.use(cors());
app.use(express.json());


// Test Route
app.get("/", (req, res) => {
  res.json({ message: "Airbnb Backend is running" });
});


// Get all properties
app.get("/api/properties", async (req, res) => {
  try {
    const [rows] = await pool.query(
      "SELECT * FROM properties ORDER BY id"
    );

    res.json(rows);
  } catch (error) {
    console.error("Error fetching properties:", error.message);

    res.status(500).json({
      message: "Failed to fetch properties"
    });
  }
});


// Get single property by ID
app.get("/api/properties/:id", async (req, res) => {
  try {
    const { id } = req.params;

    const [rows] = await pool.query(
      "SELECT * FROM properties WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error("Error fetching property:", error.message);

    res.status(500).json({
      message: "Failed to fetch property"
    });
  }
});


// Signup API
app.post("/api/signup", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        message: "All fields are required"
      });
    }

    // Check if user already exists
    const [existingUser] = await pool.query(
      "SELECT id FROM users WHERE email = ?",
      [email]
    );

    if (existingUser.length > 0) {
      return res.status(409).json({
        message: "Email already registered"
      });
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Insert user
    await pool.query(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashedPassword]
    );

    res.status(201).json({
      message: "Signup successful"
    });
  } catch (error) {
    console.error("Signup error:", error.message);

    res.status(500).json({
      message: "Signup failed"
    });
  }
});



// Login API
app.post("/api/login", async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        message: "Email and password are required"
      });
    }

    // Find user by email
    const [users] = await pool.query(
      "SELECT * FROM users WHERE email = ?",
      [email]
    );

    if (users.length === 0) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    const user = users[0];

    // Compare password
    const isPasswordValid = await bcrypt.compare(
      password,
      user.password
    );

    if (!isPasswordValid) {
      return res.status(401).json({
        message: "Invalid email or password"
      });
    }

    res.json({
      message: "Login successful",
      user: {
        id: user.id,
        name: user.name,
        email: user.email
      }
    });

  } catch (error) {
    console.error("Login error:", error.message);

    res.status(500).json({
      message: "Login failed"
    });
  }
});






// Create Booking API
app.post("/api/bookings", async (req, res) => {
  try {
    const {
      user_id,
      property_id,
      check_in,
      check_out,
      guests
    } = req.body;

    
    if (
      !user_id ||
      !property_id ||
      !check_in ||
      !check_out ||
      !guests
    ) {
      return res.status(400).json({
        message: "All booking fields are required"
      });
    }

    
    const [properties] = await pool.query(
      "SELECT * FROM properties WHERE id = ?",
      [property_id]
    );

    if (properties.length === 0) {
      return res.status(404).json({
        message: "Property not found"
      });
    }

    const property = properties[0];

    // Calculate number of nights
    const checkInDate = new Date(check_in);
    const checkOutDate = new Date(check_out);

    const difference =
      checkOutDate.getTime() - checkInDate.getTime();

    const nights = difference / (1000 * 60 * 60 * 24);

    if (nights <= 0) {
      return res.status(400).json({
        message: "Check-out date must be after check-in date"
      });
    }

    
    const total_price = nights * property.price;

    // Insert booking
    const [result] = await pool.query(
      `INSERT INTO bookings
      (user_id, property_id, check_in, check_out, guests, total_price)
      VALUES (?, ?, ?, ?, ?, ?)`,
      [
        user_id,
        property_id,
        check_in,
        check_out,
        guests,
        total_price
      ]
    );

    res.status(201).json({
      message: "Booking successful",
      booking: {
        id: result.insertId,
        user_id,
        property_id,
        check_in,
        check_out,
        guests,
        total_price
      }
    });

  } catch (error) {
    console.error("Booking error:", error.message);

    res.status(500).json({
      message: "Booking failed"
    });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});