import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function Navbar() {

  const [location, setLocation] = useState("");
  const navigate = useNavigate();

  const handleSearch = (e) => {
    e.preventDefault();

    if (location.trim()) {
      navigate(`/?location=${encodeURIComponent(location.trim())}`);
    }
  };

  return (
    <nav className="navbar">

      <div className="nav-logo">
         Hotel Booking
      </div>

      <div className="nav-links">

        <Link to="/">Home</Link>

        <Link to="/booking-history">My Bookings</Link>

        <a href="/#about">About Us</a>

        <a href="/#contact">Contact Us</a>

      </div>

    </nav>
  );
}

export default Navbar;