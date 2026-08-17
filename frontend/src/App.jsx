
import Navbar from "./components/Navbar";
import SearchBar from "./components/SearchBar";
import "./App.css";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Footer from "./components/Footer";



import All from "./pages/All";
import Homes from "./pages/Homes";
import Experiences from "./pages/Experiences";
import Services from "./pages/Services";

import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import PropertyDetails from "./pages/PropertyDetails";



function App() {
  return (
    <BrowserRouter>

      <Navbar />

      <SearchBar />

      <Routes>

        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/property/:id"
          element={<PropertyDetails />}
        />

        <Route
          path="/login"
          element={<Login />}
        />


        <Route
         path="/signup"
         element={<Signup />}
         />







         <Route
  path="/all"
  element={<All />}
/>

<Route
  path="/homes"
  element={<Homes />}
/>

<Route
  path="/experiences"
  element={<Experiences />}
/>

<Route
  path="/services"
  element={<Services />}
/>

      </Routes>

      <Footer />

    </BrowserRouter>
  );
}


export default App;