import { useState } from "react";

function Footer() {
    const [activeCategory, setActiveCategory] = useState("Popular");

    const categoryDestinations = {
  "Popular": [
    ["Canmore", "Canada"],
    ["Anaheim", "California"],
    ["Benalmádena", "Spain"],
    ["Marbella", "Spain"],
    ["Mijas", "Spain"],
    ["Prescott", "Arizona"],
    ["Scottsdale", "Arizona"],
    ["Tucson", "Arizona"],
    ["Jasper", "Canada"],
    ["Mountain View", "California"],
    ["Sonoma", "California"],
    ["San Diego", "California"],
    ["Barcelona", "Spain"],
    ["London", "United Kingdom"],
    ["Paris", "France"]
  ],

  "Arts & culture": [
    ["Jaipur", "India"],
    ["Varanasi", "India"],
    ["Rome", "Italy"],
    ["Paris", "France"],
    ["Kyoto", "Japan"],
    ["Florence", "Italy"],
    ["Barcelona", "Spain"],
    ["London", "United Kingdom"],
    ["Lisbon", "Portugal"],
    ["Istanbul", "Türkiye"],
    ["Athens", "Greece"],
    ["Vienna", "Austria"],
    ["Prague", "Czech Republic"],
    ["Marrakech", "Morocco"],
    ["Cairo", "Egypt"]
  ],

  "Outdoors": [
    ["Rishikesh", "India"],
    ["Manali", "India"],
    ["Queenstown", "New Zealand"],
    ["Banff", "Canada"],
    ["Bend", "Oregon"],
    ["Sedona", "Arizona"],
    ["Denver", "Colorado"],
    ["Moab", "Utah"],
    ["Whistler", "Canada"],
    ["Boulder", "Colorado"],
    ["Aspen", "Colorado"],
    ["Lake Tahoe", "California"],
    ["Zion", "Utah"],
    ["Yosemite", "California"],
    ["Yellowstone", "Wyoming"]
  ],

  "Mountains": [
    ["Manali", "India"],
    ["Mussoorie", "India"],
    ["Nainital", "India"],
    ["Banff", "Canada"],
    ["Aspen", "Colorado"],
    ["Interlaken", "Switzerland"],
    ["Chamonix", "France"],
    ["Zermatt", "Switzerland"],
    ["Queenstown", "New Zealand"],
    ["Whistler", "Canada"],
    ["Jackson", "Wyoming"],
    ["Lake Tahoe", "California"],
    ["Park City", "Utah"],
    ["Vail", "Colorado"],
    ["Big Bear", "California"]
  ],

  "Beach": [
    ["North Goa", "India"],
    ["South Goa", "India"],
    ["Miami", "Florida"],
    ["Malibu", "California"],
    ["Honolulu", "Hawaii"],
    ["Cancún", "Mexico"],
    ["Bali", "Indonesia"],
    ["Phuket", "Thailand"],
    ["Pattaya", "Thailand"],
    ["Gold Coast", "Australia"],
    ["Maui", "Hawaii"],
    ["Mykonos", "Greece"],
    ["Ibiza", "Spain"],
    ["Algarve", "Portugal"],
    ["Nice", "France"]
  ],

  "Unique stays": [
    ["Treehouse stays", "India"],
    ["Houseboats", "India"],
    ["Glass houses", "Switzerland"],
    ["Cabins", "Canada"],
    ["Tiny homes", "United States"],
    ["Farm stays", "India"],
    ["Beach houses", "Goa"],
    ["Desert stays", "Dubai"],
    ["Castle stays", "Scotland"],
    ["Dome stays", "Norway"],
    ["Cottages", "United Kingdom"],
    ["Airstreams", "United States"],
    ["Boats", "Netherlands"],
    ["Lighthouses", "Canada"],
    ["Caves", "Turkey"]
  ],

  "Things to do": [
    ["Delhi", "India"],
    ["Mumbai", "India"],
    ["Dehradun", "India"],
    ["London", "United Kingdom"],
    ["Paris", "France"],
    ["Dubai", "UAE"],
    ["New York", "United States"],
    ["Tokyo", "Japan"],
    ["Singapore", "Singapore"],
    ["Sydney", "Australia"],
    ["Rome", "Italy"],
    ["Bangkok", "Thailand"],
    ["Istanbul", "Türkiye"],
    ["Barcelona", "Spain"],
    ["Amsterdam", "Netherlands"]
  ]
};
  return (
    <footer className="footer">

      <h2>Inspiration for future getaways</h2>

      {/* <p className="footer-category-title">
       {activeCategory}
       </p> */}

      {/* <div className="footer-tabs">
        <button className="active-footer-tab">Popular</button>
        <button>Arts & culture</button>
        <button>Outdoors</button>
        <button>Mountains</button>
        <button>Beach</button>
        <button>Unique stays</button>
        <button>Things to do</button>
      </div> */}



      <div className="footer-tabs">

  <button
    className={activeCategory === "Popular" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Popular")}
  >
    Popular
  </button>

  <button
    className={activeCategory === "Arts & culture" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Arts & culture")}
  >
    Arts & culture
  </button>

  <button
    className={activeCategory === "Outdoors" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Outdoors")}
  >
    Outdoors
  </button>

  <button
    className={activeCategory === "Mountains" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Mountains")}
  >
    Mountains
  </button>

  <button
    className={activeCategory === "Beach" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Beach")}
  >
    Beach
  </button>

  <button
    className={activeCategory === "Unique stays" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Unique stays")}
  >
    Unique stays
  </button>

  <button
    className={activeCategory === "Things to do" ? "active-footer-tab" : ""}
    onClick={() => setActiveCategory("Things to do")}
  >
    Things to do
  </button>

</div>

<div className="footer-destinations">

  {categoryDestinations[activeCategory].map(
    ([place, country], index) => (
      <div key={index}>
        <strong>{place}</strong>
        <span>{country}</span>
      </div>
    )
  )}

</div>

<div className="footer-main">

  <div className="footer-column">
    <h3>Support</h3>
    <p>Help Centre</p>
    <p>AirCover</p>
    <p>Anti-discrimination</p>
    <p>Disability support</p>
    <p>Cancellation options</p>
  </div>

  <div className="footer-column">
    <h3>Hosting</h3>
    <p>Airbnb your home</p>
    <p>AirCover for hosts</p>
    <p>Hosting resources</p>
    <p>Community forum</p>
    <p>Hosting responsibly</p>
  </div>

  <div className="footer-column">
    <h3>Airbnb</h3>
    <p>Newsroom</p>
    <p>New features</p>
    <p>Careers</p>
    <p>Investors</p>
    <p>Gift cards</p>
  </div>

</div>

<div className="footer-bottom">

  <div className="footer-legal">
    <span>© 2026 Airbnb Clone</span>
    <span>Privacy</span>
    <span>Terms</span>
    <span>Sitemap</span>
    <span>Company details</span>
  </div>

  <div className="footer-settings">
    <span>🌐 English (India)</span>
    <span>₹ INR</span>
    <span>f</span>
    <span>𝕏</span>
    <span>◎</span>
  </div>

</div>

    </footer>
  );
}

export default Footer;