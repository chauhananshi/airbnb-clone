//first 
// import { useState } from "react";
// function SearchBar() {
//     const [showWhere, setShowWhere] = useState(false);
//     const [showWhen, setShowWhen] = useState(false);
//     //const [selectedDate, setSelectedDate] = useState(null);

//     const [checkIn, setCheckIn] = useState(null);
//     const [checkOut, setCheckOut] = useState(null);

//     const [adults, setAdults] = useState(0);
//     const [children, setChildren] = useState(0);
//     const [infants, setInfants] = useState(0);
//     const [pets, setPets] = useState(0);

//     const [showWho, setShowWho] = useState(false);

//     const [selectedDestination, setSelectedDestination] = useState(null);




// const handleDateClick = (date) => {
//   if (!checkIn) {
//     setCheckIn(date);
//   } else if (!checkOut) {
//     setCheckOut(date);
//   } else {
//     setCheckIn(date);
//     setCheckOut(null);
//   }
// };


// const handleSearch = () => {
//   alert(
//     `Where: ${selectedDestination || "Not selected"}
// When: ${checkIn || "Not selected"} - ${checkOut || "Not selected"}
// Guests: ${adults + children + infants + pets}`
//   );
// };




// const getDateClass = (date) => {
//   if (checkIn === date || checkOut === date) {
//     return "selected-date";
//   }

//   return "";
// };

//   return (
//     <div className="search-bar">

    

      
//   <div
//   className="search-section"
//   onClick={() => setShowWhere(!showWhere)}
//  >
  



// <strong>Where</strong>
// <span>{selectedDestination || "Add destination"}</span>
// </div>



//   {showWhere && (
//   <div className="where-menu">
//     <h3>Suggested destinations</h3>

//     <div className="destination">
//       <strong>Nearby</strong>
//       <span>Find what’s around you</span>
//     </div>

//     <div className="destination">
//       <strong>Noida, Uttar Pradesh</strong>
//       <span>Near you</span>
//     </div>

    



//     <div
//   className="destination"
//   onClick={() => {
//     setSelectedDestination("Dehradun, Uttarakhand");
//     setShowWhere(false);
//   }}
// >
//   <strong>Dehradun, Uttarakhand</strong>
//   <span>For nature lovers</span>
// </div>



//     <div className="destination">
//       <strong>Gurgaon District, Haryana</strong>
//       <span>Near you</span>
//     </div>

//     <div className="destination">
//       <strong>New Delhi, Delhi</strong>
//       <span>For sights like India Gate</span>
//     </div>

//     <div className="destination">
//       <strong>North Goa, Goa</strong>
//       <span>Popular beach destination</span>
//     </div>

//     <div className="destination">
//       <strong>Varanasi, Uttar Pradesh</strong>
//       <span>A hidden gem</span>
//     </div>

//     <div className="destination">
//       <strong>Greater Noida, Uttar Pradesh</strong>
//       <span>Near you</span>
//     </div>

//     <div className="destination">
//       <strong>Rishikesh, Uttarakhand</strong>
//       <span>For nature lovers</span>
//     </div>

//     <div className="destination">
//       <strong>Mussoorie, Uttarakhand</strong>
//       <span>Off the beaten path</span>
//     </div>

//     <div className="destination">
//       <strong>Manali, Himachal Pradesh</strong>
//       <span>Great for winter getaways</span>
//     </div>

//     <div className="destination">
//       <strong>Ghaziabad, Uttar Pradesh</strong>
//       <span>Near you</span>
//     </div>

//     <div className="destination">
//       <strong>Lucknow, Uttar Pradesh</strong>
//       <span>For its stunning architecture</span>
//     </div>

//     <div className="destination">
//       <strong>South Delhi, Delhi</strong>
//       <span>Near you</span>
//     </div>

//     <div className="destination">
//       <strong>Nainital, Uttarakhand</strong>
//       <span>Known for its lakes</span>
//     </div>

//     <div className="destination">
//       <strong>Pune, Maharashtra</strong>
//       <span>A hidden gem</span>
//     </div>

//     <div className="destination">
//       <strong>South Goa, Goa</strong>
//       <span>Popular beach destination</span>
//     </div>

//     <div className="destination">
//       <strong>Mumbai, Maharashtra</strong>
//       <span>For sights like Gateway of India</span>
//     </div>

//     <div className="destination">
//       <strong>Vrindavan, Uttar Pradesh</strong>
//       <span>Off the beaten path</span>
//     </div>

//     <div className="destination">
//       <strong>Puri, Odisha</strong>
//       <span>A hidden gem</span>
//     </div>

//     <div className="destination">
//       <strong>Guwahati, Assam</strong>
//       <span>For sights like Kamakhya Temple</span>
//     </div>
//   </div>
// )}

// <div
//   className="search-section"
//   onClick={() => setShowWhen(!showWhen)}
//   >
//   <strong>When</strong>

//  <span>
//      {checkIn
//     ? checkOut
//       ? `${checkIn} - ${checkOut}`
//       : checkIn
//     : "Add dates"}
//    </span>
// </div>




// {showWhen && (
//   <div className="when-menu">
//     <div className="date-tabs">
//       <button>Dates</button>
//       <button>Flexible</button>
//     </div>





//     <div className="calendar-container">

//   <div className="calendar">
//     <h3>August 2026</h3>

//     <div className="weekdays">
//       <span>S</span>
//       <span>M</span>
//       <span>T</span>
//       <span>W</span>
//       <span>T</span>
//       <span>F</span>
//       <span>S</span>
//     </div>

//     <div className="days">
//       <span></span>
//       <span></span>
//       <span></span>
//       <span></span>
//       <span></span>
//       <span></span>


// <button className={getDateClass("1 August")} onClick={() => handleDateClick("1 August")}>1</button>
// <button className={getDateClass("2 August")} onClick={() => handleDateClick("2 August")}>2</button>
// <button className={getDateClass("3 August")} onClick={() => handleDateClick("3 August")}>3</button>
// <button className={getDateClass("4 August")} onClick={() => handleDateClick("4 August")}>4</button>
// <button className={getDateClass("5 August")} onClick={() => handleDateClick("5 August")}>5</button>
// <button className={getDateClass("6 August")} onClick={() => handleDateClick("6 August")}>6</button>
// <button className={getDateClass("7 August")} onClick={() => handleDateClick("7 August")}>7</button>
// <button className={getDateClass("8 August")} onClick={() => handleDateClick("8 August")}>8</button>
// <button className={getDateClass("9 August")} onClick={() => handleDateClick("9 August")}>9</button>
// <button className={getDateClass("10 August")} onClick={() => handleDateClick("10 August")}>10</button>
// <button className={getDateClass("11 August")} onClick={() => handleDateClick("11 August")}>11</button>
// <button className={getDateClass("12 August")} onClick={() => handleDateClick("12 August")}>12</button>
// <button className={getDateClass("13 August")} onClick={() => handleDateClick("13 August")}>13</button>
// <button className={getDateClass("14 August")} onClick={() => handleDateClick("14 August")}>14</button>
// <button className={getDateClass("15 August")} onClick={() => handleDateClick("15 August")}>15</button>
// <button className={getDateClass("16 August")} onClick={() => handleDateClick("16 August")}>16</button>
// <button className={getDateClass("17 August")} onClick={() => handleDateClick("17 August")}>17</button>
// <button className={getDateClass("18 August")} onClick={() => handleDateClick("18 August")}>18</button>
// <button className={getDateClass("19 August")} onClick={() => handleDateClick("19 August")}>19</button>
// <button className={getDateClass("20 August")} onClick={() => handleDateClick("20 August")}>20</button>
// <button className={getDateClass("21 August")} onClick={() => handleDateClick("21 August")}>21</button>
// <button className={getDateClass("22 August")} onClick={() => handleDateClick("22 August")}>22</button>
// <button className={getDateClass("23 August")} onClick={() => handleDateClick("23 August")}>23</button>
// <button className={getDateClass("24 August")} onClick={() => handleDateClick("24 August")}>24</button>
// <button className={getDateClass("25 August")} onClick={() => handleDateClick("25 August")}>25</button>
// <button className={getDateClass("26 August")} onClick={() => handleDateClick("26 August")}>26</button>
// <button className={getDateClass("27 August")} onClick={() => handleDateClick("27 August")}>27</button>
// <button className={getDateClass("28 August")} onClick={() => handleDateClick("28 August")}>28</button>
// <button className={getDateClass("29 August")} onClick={() => handleDateClick("29 August")}>29</button>
// <button className={getDateClass("30 August")} onClick={() => handleDateClick("30 August")}>30</button>
// <button className={getDateClass("31 August")} onClick={() => handleDateClick("31 August")}>31</button>
//     </div>
//   </div>


//   <div className="calendar">
//     <h3>September 2026</h3>

//     <div className="weekdays">
//       <span>S</span>
//       <span>M</span>
//       <span>T</span>
//       <span>W</span>
//       <span>T</span>
//       <span>F</span>
//       <span>S</span>
//     </div>

//     <div className="days">

//       <span></span>
//       <span></span>
    
// <button className={getDateClass("1 September")} onClick={() => handleDateClick("1 September")}>1</button>
// <button className={getDateClass("2 September")} onClick={() => handleDateClick("2 September")}>2</button>
// <button className={getDateClass("3 September")} onClick={() => handleDateClick("3 September")}>3</button>
// <button className={getDateClass("4 September")} onClick={() => handleDateClick("4 September")}>4</button>
// <button className={getDateClass("5 September")} onClick={() => handleDateClick("5 September")}>5</button>
// <button className={getDateClass("6 September")} onClick={() => handleDateClick("6 September")}>6</button>
// <button className={getDateClass("7 September")} onClick={() => handleDateClick("7 September")}>7</button>
// <button className={getDateClass("8 September")} onClick={() => handleDateClick("8 September")}>8</button>
// <button className={getDateClass("9 September")} onClick={() => handleDateClick("9 September")}>9</button>
// <button className={getDateClass("10 September")} onClick={() => handleDateClick("10 September")}>10</button>
// <button className={getDateClass("11 September")} onClick={() => handleDateClick("11 September")}>11</button>
// <button className={getDateClass("12 September")} onClick={() => handleDateClick("12 September")}>12</button>
// <button className={getDateClass("13 September")} onClick={() => handleDateClick("13 September")}>13</button>
// <button className={getDateClass("14 September")} onClick={() => handleDateClick("14 September")}>14</button>
// <button className={getDateClass("15 September")} onClick={() => handleDateClick("15 September")}>15</button>
// <button className={getDateClass("16 September")} onClick={() => handleDateClick("16 September")}>16</button>
// <button className={getDateClass("17 September")} onClick={() => handleDateClick("17 September")}>17</button>
// <button className={getDateClass("18 September")} onClick={() => handleDateClick("18 September")}>18</button>
// <button className={getDateClass("19 September")} onClick={() => handleDateClick("19 September")}>19</button>
// <button className={getDateClass("20 September")} onClick={() => handleDateClick("20 September")}>20</button>
// <button className={getDateClass("21 September")} onClick={() => handleDateClick("21 September")}>21</button>
// <button className={getDateClass("22 September")} onClick={() => handleDateClick("22 September")}>22</button>
// <button className={getDateClass("23 September")} onClick={() => handleDateClick("23 September")}>23</button>
// <button className={getDateClass("24 September")} onClick={() => handleDateClick("24 September")}>24</button>
// <button className={getDateClass("25 September")} onClick={() => handleDateClick("25 September")}>25</button>
// <button className={getDateClass("26 September")} onClick={() => handleDateClick("26 September")}>26</button>
// <button className={getDateClass("27 September")} onClick={() => handleDateClick("27 September")}>27</button>
// <button className={getDateClass("28 September")} onClick={() => handleDateClick("28 September")}>28</button>
// <button className={getDateClass("29 September")} onClick={() => handleDateClick("29 September")}>29</button>
// <button className={getDateClass("30 September")} onClick={() => handleDateClick("30 September")}>30</button>
//     </div>
//   </div>

// </div>

//     <div className="date-flexibility">
//       <button>Exact dates</button>
//       <button>± 1 day</button>
//       <button>± 2 days</button>
//       <button>± 3 days</button>
//       <button>± 7 days</button>
//       <button>± 14 days</button>
//     </div>
//   </div>
// )}

// <div
//         className="search-section"
//          onClick={() => setShowWho(!showWho)}
//        >
//         <strong>Who</strong>
//          <span>
//            {adults + children + infants + pets > 0
//            ? `${adults + children + infants + pets} guests`
//             : "Add guests"}
//          </span>
//         </div>







//      {showWho && (
//   <div className="who-menu">

//     <div className="guest-row">
//       <div>
//         <strong>Adults</strong>
//         <span>Ages 13 or above</span>
//       </div>

//       <div className="counter">
//         <button onClick={() => setAdults(Math.max(0, adults - 1))}>−</button>
//         <span>{adults}</span>
//         <button onClick={() => setAdults(adults + 1)}>+</button>
//       </div>
//     </div>

//     <div className="guest-row">
//       <div>
//         <strong>Children</strong>
//         <span>Ages 2–12</span>
//       </div>

//       <div className="counter">
//         <button onClick={() => setChildren(Math.max(0, children - 1))}>−</button>
//         <span>{children}</span>
//         <button onClick={() => setChildren(children + 1)}>+</button>
//       </div>
//     </div>

//     <div className="guest-row">
//       <div>
//         <strong>Infants</strong>
//         <span>Under 2</span>
//       </div>

//       <div className="counter">
//         <button onClick={() => setInfants(Math.max(0, infants - 1))}>−</button>
//         <span>{infants}</span>
//         <button onClick={() => setInfants(infants + 1)}>+</button>
//       </div>
//     </div>

//     <div className="guest-row">
//       <div>
//         <strong>Pets</strong>
//         <span>Bringing a service animal?</span>
//       </div>

//       <div className="counter">
//         <button onClick={() => setPets(Math.max(0, pets - 1))}>−</button>
//         <span>{pets}</span>
//         <button onClick={() => setPets(pets + 1)}>+</button>
//       </div>
//     </div>

//   </div>
// )}


// <button className="search-button" onClick={handleSearch}>
//   🔍
// </button>

//     </div>


    
//   );
// }

// export default SearchBar;















//second 



// import React, { useState, useEffect } from 'react';
// import { Helmet } from 'react-helmet';
// import { useLocation, useNavigate } from 'react-router-dom';
// import SearchEngine from '@/components/SearchEngine.jsx';
// import SearchModifier from '@/components/SearchModifier.jsx';
// import SearchResults from '@/components/SearchResults.jsx';
// import { motion, AnimatePresence } from 'framer-motion';

// const SearchPage = () => {
//   const location = useLocation();
//   const navigate = useNavigate();
//   const [searchCriteria, setSearchCriteria] = useState(null);
//   const [isEditing, setIsEditing] = useState(true);

//   useEffect(() => {
//     const params = new URLSearchParams(location.search);
//     const criteria = {
//       where: params.get('location') || '',
//       checkIn: params.get('checkIn') || '',
//       checkOut: params.get('checkOut') || '',
//       guests: params.get('guests') || '1',
//     };

//     if (criteria.where || criteria.checkIn || criteria.checkOut || location.search.includes('guests')) {
//       setSearchCriteria(criteria);
//       setIsEditing(false);
//       localStorage.setItem('takeon_search', JSON.stringify(criteria));
//     } else {
//       const saved = localStorage.getItem('takeon_search');
//       if (saved) {
//         try {
//           const parsed = JSON.parse(saved);
//           if (parsed.where || parsed.checkIn || parsed.checkOut || parsed.guests) {
//             setSearchCriteria(parsed);
//             setIsEditing(false);
//           }
//         } catch (e) {
//           console.error('Error parsing saved search', e);
//         }
//       }
//     }
//   }, [location.search]);

//   const handleSearch = (criteria) => {
//     setSearchCriteria(criteria);
//     setIsEditing(false);
//     localStorage.setItem('takeon_search', JSON.stringify(criteria));

//     const params = new URLSearchParams();
//     if (criteria.where) params.set('location', criteria.where);
//     if (criteria.checkIn) params.set('checkIn', criteria.checkIn);
//     if (criteria.checkOut) params.set('checkOut', criteria.checkOut);
//     if (criteria.guests) params.set('guests', criteria.guests);
//     navigate({ pathname: '/search', search: params.toString() }, { replace: true });
    
//     // Scroll slightly to results
//     window.scrollTo({ top: 0, behavior: 'smooth' });
//   };

//   const handleEditClick = () => {
//     setIsEditing(true);
//   };

//   const handleCancelEdit = () => {
//     if (searchCriteria) {
//       setIsEditing(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-background pt-24 pb-20">
//       <Helmet>
//         <title>Search Properties | TakeOn BnB</title>
//         <meta name="description" content="Find the perfect stay for your next trip." />
//       </Helmet>

//       <div className="max-w-[1600px] mx-auto px-4 sm:px-6 lg:px-8">
        
//         {/* Search Header Area */}
//         <div className="relative z-10 w-full mb-8">
//           <AnimatePresence mode="wait">
//             {isEditing ? (
//               <motion.div
//                 key="engine"
//                 initial={{ opacity: 0, y: -20, height: 0 }}
//                 animate={{ opacity: 1, y: 0, height: 'auto' }}
//                 exit={{ opacity: 0, y: -20, height: 0 }}
//                 transition={{ duration: 0.3 }}
//                 className="w-full flex justify-center py-4"
//               >
//                 <div className="w-full max-w-4xl">
//                   <h1 className="text-3xl font-bold text-foreground text-center mb-6">Where to next?</h1>
//                   <SearchEngine 
//                     onSearch={handleSearch} 
//                     initialData={searchCriteria} 
//                     onCancel={searchCriteria ? handleCancelEdit : undefined}
//                   />
//                 </div>
//               </motion.div>
//             ) : (
//               <motion.div
//                 key="modifier"
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 exit={{ opacity: 0, y: 20 }}
//                 transition={{ duration: 0.3 }}
//                 className="w-full py-2 sticky top-20 bg-background/95 backdrop-blur z-40 pb-4 border-b border-border mb-6"
//               >
//                 <SearchModifier 
//                   criteria={searchCriteria} 
//                   onEditClick={handleEditClick} 
//                 />
//               </motion.div>
//             )}
//           </AnimatePresence>
//         </div>

//         {/* Results Area */}
//         <div className="w-full">
//           {searchCriteria && !isEditing ? (
//             <SearchResults criteria={searchCriteria} />
//           ) : (
//             isEditing && !searchCriteria && (
//               <div className="text-center py-20 opacity-50 mt-10">
//                 <SearchEngine className="w-16 h-16 mx-auto mb-4 text-muted-foreground" />
//                 <p className="text-xl font-medium text-muted-foreground">Enter a destination to start searching</p>
//               </div>
//             )
//           )}
//         </div>

//       </div>
//     </div>
//   );
// };

// export default SearchPage;





import React from "react";

function SearchBar() {
  return (
    <div
      style={{
        width: "100%",
        padding: "20px",
        display: "flex",
        justifyContent: "center",
        background: "#fff",
      }}
    >
      <div
        style={{
          width: "90%",
          maxWidth: "850px",
          height: "65px",
          border: "1px solid #ddd",
          borderRadius: "40px",
          display: "flex",
          alignItems: "center",
          padding: "0 10px 0 25px",
          boxShadow: "0 3px 12px rgba(0,0,0,0.08)",
        }}
      >
        <div style={{ flex: 1 }}>
          <small>Where</small>
          <div>Search destinations</div>
        </div>

        <div style={{ flex: 1 }}>
          <small>When</small>
          <div>Add dates</div>
        </div>

        <div style={{ flex: 1 }}>
          <small>Who</small>
          <div>Add guests</div>
        </div>

        <button
          style={{
            width: "50px",
            height: "50px",
            borderRadius: "50%",
            border: "none",
            background: "#ff385c",
            color: "white",
            fontSize: "20px",
            cursor: "pointer",
          }}
        >
          🔍
        </button>
      </div>
    </div>
  );
}

export default SearchBar;