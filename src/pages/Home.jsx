import { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import HotelCard from "../components/HotelCard";
import hotels from "../data/hotels.js";
import "../home.css";

function Home() {

  const [searchParams] = useSearchParams();

  const [search, setSearch] = useState(
    searchParams.get("location") || ""
  );

  const [maxPrice, setMaxPrice] = useState(5000);
  const [rating, setRating] = useState("All");

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");

  // Navbar Search Update
  useEffect(() => {
    setSearch(searchParams.get("location") || "");
  }, [searchParams]);

  const today = new Date().toISOString().split("T")[0];

  // Filter Hotels
  const filteredHotels = hotels.filter((hotel) => {

    return (
      hotel.location.toLowerCase().includes(search.toLowerCase()) &&
      hotel.price <= Number(maxPrice) &&
      (rating === "All" || hotel.rating >= Number(rating))
    );

  });

  return (

    <div className="home-page">

      {/* Hero Section */}

      <section className="booking-hero">

        <div className="hero-text">

          <h1>Find your next stay</h1>

          <p>
            Search deals on hotels, homes and much more...
          </p>

        </div>

        {/* Search Box */}

        <div className="search-box">

          <input
            type="text"
            placeholder="Search by location..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button className="search-btn"
            onClick={() => {
              document.getElementById("hotels").scrollIntoView({
                behavior: "smooth"
              });
            }}
          >
            Search Hotels
          </button>

        </div>

      </section>

      {/* Offers */}

      <section className="offers-section">

        <h2>Offers</h2>

        <p>Promotions, deals and special offers for you</p>

        <div className="offer-card">

          <div>

            <h3>Find your perfect getaway</h3>

            <p>
              Explore comfortable hotels at affordable prices.
            </p>

            <a href="#hotels">Explore Hotels</a>

          </div>

          <div className="offer-icon"></div>

        </div>

      </section>

      {/* Popular Destinations */}

      <section className="destinations">

        <h2>Explore India</h2>

        <p>Popular destinations for your next trip</p>

        <div className="destination-list">

          <div
            className="destination-card"
            onClick={() => setSearch("Indore")}
          >
            <h3> Indore</h3>
            <p>Explore hotels in Indore</p>
          </div>

          <div
            className="destination-card"
            onClick={() => setSearch("Bhopal")}
          >
            <h3> Bhopal</h3>
            <p>Explore hotels in Bhopal</p>
          </div>

          <div
            className="destination-card"
            onClick={() => setSearch("Ujjain")}
          >
            <h3> Ujjain</h3>
            <p>Explore hotels in Ujjain</p>
          </div>

        </div>

      </section>

      {/* Recommended Hotels */}

      <section className="hotels-section" id="hotels">

        <h2>Recommended Hotels</h2>

        <p>Find the perfect place for your stay</p>

        <div className="filter-section">

          <select
            value={maxPrice}
            onChange={(e) => setMaxPrice(e.target.value)}
          >
            <option value="2000">Under ₹2000</option>
            <option value="3000">Under ₹3000</option>
            <option value="5000">Under ₹5000</option>
            <option value="10000">Under ₹10000</option>
          </select>

          <select
            value={rating}
            onChange={(e) => setRating(e.target.value)}
          >
            <option value="All">All Ratings</option>
            <option value="4">4+ Stars</option>
            <option value="4.5">4.5+ Stars</option>
          </select>

        </div>

        {/* Hotel Cards */}

        <div className="hotel-container">

          {filteredHotels.length > 0 ? (

            filteredHotels.map((hotel) => (

              <HotelCard
                key={hotel.id}
                hotel={hotel}
              />

            ))

          ) : (

            <h3>No Hotels Found!</h3>

          )}

        </div>

      </section>

      {/* Why Choose Us */}

      <section className="why-us">

        <h2>Why Book With Us?</h2>

        <div className="why-list">

          <div>
            <h3>🏨 Quality Hotels</h3>
            <p>Discover comfortable places to stay.</p>
          </div>

          <div>
            <h3>📅 Easy Booking</h3>
            <p>Book your room in just a few steps.</p>
          </div>

          <div>
            <h3>💰 Affordable Prices</h3>
            <p>Find hotels within your budget.</p>
          </div>

        </div>

      </section>

      {/* Footer */}

      <footer className="footer" id="contact">

        <h2>Hotel Booking</h2>

        <p>Your perfect stay starts here.</p>

        <p id="about">About Us | Contact Us | Help Center</p>

        <hr />

        <p>
          © 2026 Hotel Booking Management System
        </p>

      </footer>

    </div>

  );

}

export default Home;