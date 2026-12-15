import { BrowserRouter, Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import HotelDetails from "./pages/HotelDetails";
import BookingHistory from "./pages/BookingHistory";

function App() {

  return (
    <BrowserRouter>

      <Navbar />

      <Routes>

        <Route path="/" element={<Home />} />

        <Route path="/hotel/:id" element={<HotelDetails />} />
        <Route path="/booking-history" element={<BookingHistory />}/>

      </Routes>

    </BrowserRouter>
  );
}

export default App;