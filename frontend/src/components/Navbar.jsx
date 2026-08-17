
import { useState } from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {

  const [showLanguage, setShowLanguage] = useState(false);
  const [showMenu, setShowMenu] = useState(false);
  const navigate = useNavigate();
  // const navigate = useNavigate();
  return (
    <nav className="navbar">
      <div className="logo">airbnb</div>



      <div className="nav-center">
  {/* <div className="nav-item">
    <span className="nav-icon">✨</span>
    <span>All</span>
  </div>

  <div className="nav-item">
    <span className="nav-icon">🏠</span>
    <span>Homes</span>
  </div>

  <div className="nav-item">
    <span className="nav-icon">🎈</span>
    <span>Experiences</span>
  </div>

  <div className="nav-item">
    <span className="nav-icon">🛎️</span>
    <span>Services</span>
  </div> */}



  <div
  className="nav-item"
  onClick={() => navigate("/all")}
>
  <span className="nav-icon">✨</span>
  <span>All</span>
</div>

<div
  className="nav-item"
  onClick={() => navigate("/homes")}
>
  <span className="nav-icon">🏠</span>
  <span>Homes</span>
</div>

<div
  className="nav-item"
  onClick={() => navigate("/experiences")}
>
  <span className="nav-icon">🎈</span>
  <span>Experiences</span>
</div>

<div
  className="nav-item"
  onClick={() => navigate("/services")}
>
  <span className="nav-icon">🛎️</span>
  <span>Services</span>
</div>
   </div>

      



  <div className="nav-right">

  <span
    onClick={() => setShowLanguage(!showLanguage)}
    className="nav-action"
  >
    🌐
  </span>

 

  <span
  className="nav-action"
  onClick={() => {
    setShowMenu(!showMenu);
    setShowLanguage(false);
  }}
>
  ☰
</span>

</div>




{showLanguage && (
  <div className="language-overlay">

    <div className="language-modal">

      <button
        className="language-close"
        onClick={() => setShowLanguage(false)}
      >
        ×
      </button>

      <div className="language-tabs">
        <button className="active-tab">
          Language and region
        </button>

        <button>
          Currency
        </button>
      </div>

      <div className="translation-row">
        <div>
          <strong>Translation</strong>
          <p>
            Automatically translate descriptions and reviews
          </p>
        </div>

        <div className="toggle">
          <div className="toggle-circle"></div>
        </div>
      </div>

      <h3>Suggested languages and regions</h3>

      <div className="suggested-languages">
        <div>
          <strong>English</strong>
          <span>India</span>
        </div>

        <div>
          <strong>English</strong>
          <span>United Kingdom</span>
        </div>

        <div>
          <strong>हिन्दी</strong>
          <span>भारत</span>
        </div>

        <div>
          <strong>मराठी</strong>
          <span>भारत</span>
        </div>

        <div>
          <strong>தமிழ்</strong>
          <span>இந்தியா</span>
        </div>
      </div>

      <h3>Choose a language and region</h3>

      <div className="language-grid">

        <div className="selected-language">
          <strong>English</strong>
          <span>India</span>
        </div>

        <div>
          <strong>Azərbaycan dili</strong>
          <span>Azərbaycan</span>
        </div>

        <div>
          <strong>Bahasa Indonesia</strong>
          <span>Indonesia</span>
        </div>

        <div>
          <strong>Bosanski</strong>
          <span>Bosnia & Herzegovina</span>
        </div>

        <div>
          <strong>Català</strong>
          <span>España</span>
        </div>

        <div>
          <strong>Čeština</strong>
          <span>Česká republika</span>
        </div>

        <div>
          <strong>Dansk</strong>
          <span>Danmark</span>
        </div>

        <div>
          <strong>Deutsch</strong>
          <span>Deutschland</span>
        </div>

        <div>
          <strong>Deutsch</strong>
          <span>Österreich</span>
        </div>

        <div>
          <strong>English</strong>
          <span>Australia</span>
        </div>

        <div>
          <strong>English</strong>
          <span>Canada</span>
        </div>

        <div>
          <strong>English</strong>
          <span>Ireland</span>
        </div>

        <div>
          <strong>English</strong>
          <span>New Zealand</span>
        </div>

        <div>
          <strong>English</strong>
          <span>Singapore</span>
        </div>

        <div>
          <strong>Español</strong>
          <span>Argentina</span>
        </div>

        <div>
          <strong>Español</strong>
          <span>Bolivia</span>
        </div>

        <div>
          <strong>Español</strong>
          <span>Chile</span>
        </div>

        <div>
          <strong>Español</strong>
          <span>Colombia</span>
        </div>

        <div>
          <strong>Français</strong>
          <span>Belgique</span>
        </div>

      </div>

    </div>

  </div>

)}


{showMenu && (
  <div className="host-menu">

    <div className="menu-item">
      <span>❓</span>
      <strong>Help Centre</strong>
    </div>

    <div className="menu-item host-item">
      <div>
        <strong>Become a host</strong>
        <p>It’s easy to start hosting and earn extra income</p>
      </div>
      <span>🧑</span>
    </div>

    <div className="menu-item">
      <strong>Refer a host</strong>
    </div>

    <div className="menu-item">
      <strong>Find a co-host</strong>
    </div>

    {/* <div className="menu-item login-item">
      <strong>Log in or sign up</strong>
    </div> */}



    <div
     className="menu-item login-item"
     onClick={() => navigate("/login")}
    >
     <strong>Log in or sign up</strong>
    </div>

  </div>
)}


</nav>
  );
}

export default Navbar;