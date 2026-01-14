import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Flights from "./pages/Flights";
import Hotels from "./pages/Hotels";
import Deals from "./pages/Deals";
import Support from "./pages/Support";
import HotelDetails from "./pages/HotelDetails";
import SearchFlights from "./pages/SearchFlights";
import FlightResults from "./pages/FlightResults";
import FlightDetails from "./pages/FlightDetails";
import Booking from "./pages/Booking";
import PassengerDetails from "./pages/PassengerDetails";
import Payment from "./pages/Payment";
import BookingSuccess from "./pages/BookingSuccess";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";

const App = () => {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/flights" element={<Flights />} />
        <Route path="/hotels" element={<Hotels />} />
        <Route path="/deals" element={<Deals/>} />
        <Route path="/support" element={<Support/>} />
        <Route path="/hoteldetails" element={<HotelDetails />} />
        <Route path="/search-flights" element={<SearchFlights />} />
        <Route path="/flight-results" element={<FlightResults />} />
        <Route path="/flight-details" element={<FlightDetails />} />
        <Route path="/booking" element={<Booking />} />
        <Route path="/passenger" element={<PassengerDetails />} />
        <Route path="/payment" element={<Payment />} />
        <Route path="/success" element={<BookingSuccess />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/profile" element={<Profile />} />
      </Routes>

      <Footer />
    </>
  );
};

export default App;

// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Footer from './components/Footer';
// import Home from './pages/Home';
// // import SearchFlights from './pages/SearchFlights';
// // import FlightResults from './pages/FlightResults';
// // import FlightDetails from './pages/FlightDetails';
// // import Booking from './pages/Booking';
// // import PassengerDetails from './pages/PassengerDetails';
// // import Payment from './pages/Payment';
// // import BookingSuccess from './pages/BookingSuccess';
// // import Login from './pages/Login';
// // import Signup from './pages/Signup';
// // import Profile from './pages/Profile';

// const App: React.FC = () => {
//   return (
//     <Router>
//       <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
//         <Navbar />
//         <main style={{ flex: 1, paddingTop: '70px' }}>
//           <Routes>
//             <Route path="/" element={<Home />} />
//             {/* <Route path="/search-flights" element={<SearchFlights />} />
//             <Route path="/flight-results" element={<FlightResults />} />
//             <Route path="/flight-details/:id" element={<FlightDetails />} />
//             <Route path="/booking/:id" element={<Booking />} />
//             <Route path="/passenger-details" element={<PassengerDetails />} />
//             <Route path="/payment" element={<Payment />} />
//             <Route path="/booking-success" element={<BookingSuccess />} />
//             <Route path="/login" element={<Login />} />
//             {/* <Route path="/signup" element={<Signup/>} /> */}
//             {/* <Route path="/profile" element={<Profile />} /> */} 
//           </Routes>
//         </main>
//         <Footer />
//       </div>
//     </Router>
//   );
// };

// export default App;