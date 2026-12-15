import { useState } from "react";

function BookingHistory() {

  const [bookings, setBookings] = useState(() => {
    return JSON.parse(
      localStorage.getItem("bookings") || "[]"
    );
  });

  // Cancel Booking
  const cancelBooking = (id) => {

    const confirmCancel = window.confirm(
      "Are you sure you want to cancel this booking?"
    );

    if (!confirmCancel) {
      return;
    }

    const updatedBookings = bookings.map((booking) =>
      booking.id === id
        ? { ...booking, status: "Cancelled" }
        : booking
    );

    setBookings(updatedBookings);

    localStorage.setItem(
      "bookings",
      JSON.stringify(updatedBookings)
    );

    alert("Booking Cancelled Successfully!");
  };

  return (

    <div className="booking-history-page">

      <h1>My Booking History</h1>

      <p className="booking-subtitle">
        Manage and view all your hotel bookings
      </p>

      {bookings.length === 0 ? (

        <div className="no-bookings">
          <h2> No Bookings Found</h2>
          <p>You haven't booked any hotel yet.</p>
        </div>

      ) : (

        <div className="booking-list">

          {bookings.map((booking) => (

            <div className="room-card" key={booking.id}>

              <h2> {booking.hotelName}</h2>

              <p>
                📍 <strong>Location:</strong> {booking.location}
              </p>

              <p>
                🛏️ <strong>Room:</strong> {booking.roomType}
              </p>

              <p>
                📅 <strong>Check-in:</strong> {booking.checkIn}
              </p>

              <p>
                📅 <strong>Check-out:</strong> {booking.checkOut}
              </p>

              <p>
                🌙 <strong>Total Nights:</strong> {booking.totalNights}
              </p>

              <h3>
                💰 Total Amount: ₹{booking.totalAmount}
              </h3>

              <div className={
                booking.status === "Confirmed"
                  ? "status confirmed"
                  : "status cancelled"
              }>
                {booking.status === "Confirmed"
                  ? "✓ Confirmed"
                  : "✕ Cancelled"}
              </div>

              {booking.status === "Confirmed" && (

                <button
                  className="cancel-btn"
                  onClick={() => cancelBooking(booking.id)}
                >
                  Cancel Booking
                </button>

              )}

            </div>

          ))}

        </div>

      )}

    </div>

  );
}

export default BookingHistory;