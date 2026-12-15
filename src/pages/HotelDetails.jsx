import { useState } from "react";
import { useParams } from "react-router-dom";
import hotels from "../data/hotels.js";

function HotelDetails() {

  const { id } = useParams();

  const hotel = hotels.find(
    (item) => item.id === Number(id)
  );

  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [selectedRoom, setSelectedRoom] = useState(null);
  const [bookingSuccess, setBookingSuccess] = useState(false);

  const today = new Date().toISOString().split("T")[0];

  if (!hotel) {
    return <h2>Hotel Not Found</h2>;
  }

  let totalNights = 0;

  if (checkIn && checkOut) {
    const start = new Date(checkIn + "T00:00:00");
    const end = new Date(checkOut + "T00:00:00");

    totalNights = Math.round(
      (end - start) / (1000 * 60 * 60 * 24)
    );
  }

  const totalAmount =
    selectedRoom && totalNights > 0
      ? selectedRoom.price * totalNights
      : 0;

  // Confirm Booking
  const handleBooking = () => {

    if (!selectedRoom || !checkIn || !checkOut || totalNights <= 0) {
      alert("Please select room and booking dates");
      return;
    }

    const booking = {
      id: Date.now(),
      hotelName: hotel.name,
      location: hotel.location,
      roomType: selectedRoom.type,
      checkIn,
      checkOut,
      totalNights,
      totalAmount,
      status: "Confirmed"
    };

    const oldBookings = JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );

    oldBookings.push(booking);

    localStorage.setItem(
      "bookings",
      JSON.stringify(oldBookings)
    );

    setBookingSuccess(true);

    alert("Booking Successful!");
  };

  return (
    <div className="hotel-details">

      <h1>{hotel.name}</h1>

      <img src={hotel.image} alt={hotel.name} />

      <h3>Location: {hotel.location}</h3>
      <h3>Price: ₹{hotel.price} / Night</h3>
      <h3>Rating: ⭐ {hotel.rating}</h3>

      <p>{hotel.description}</p>

      <hr />

      <h2>Select Booking Dates</h2>

      <div className="date-container">

        <div>
          <label>Check-in Date:</label>

          <input
            type="date"
            min={today}
            value={checkIn}
            onChange={(e) => {
              setCheckIn(e.target.value);
              setCheckOut("");
              setBookingSuccess(false);
            }}
          />
        </div>

        <div>
          <label>Check-out Date:</label>

          <input
            type="date"
            min={checkIn || today}
            value={checkOut}
            disabled={!checkIn}
            onChange={(e) => {
              setCheckOut(e.target.value);
              setBookingSuccess(false);
            }}
          />
        </div>

      </div>

      <h2>Available Rooms</h2>

      <div className="room-container">

        {hotel.rooms.map((room) => (

          <div className="room-card" key={room.id}>

            <h3>{room.type}</h3>

            <p>Price: ₹{room.price} / Night</p>

            <p>Available Rooms: {room.available}</p>

            <button
              disabled={room.available === 0}
              onClick={() => {
                setSelectedRoom(room);
                setBookingSuccess(false);
              }}
            >
              {selectedRoom?.id === room.id
                ? "Selected"
                : "Select Room"}
            </button>

          </div>

        ))}

      </div>

      <hr />

      <h2>Booking Summary</h2>

      <p>Selected Room: {selectedRoom?.type || "Not Selected"}</p>

      <p>Total Nights: {totalNights}</p>

      <p>Price Per Night: ₹{selectedRoom?.price || 0}</p>

      <h2>Total Amount: ₹{totalAmount}</h2>

      {checkIn && checkOut && totalNights <= 0 && (
        <p style={{ color: "red" }}>
          Check-out date must be after check-in date.
        </p>
      )}

      <button
        onClick={handleBooking}
        disabled={
          !selectedRoom ||
          !checkIn ||
          !checkOut ||
          totalNights <= 0
        }
      >
        Confirm Booking
      </button>

      {bookingSuccess && (
        <h2 style={{ color: "green" }}>
          Booking Confirmed Successfully!
        </h2>
      )}

    </div>
  );
}

export default HotelDetails;