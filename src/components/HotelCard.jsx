import { Link } from "react-router-dom";

function HotelCard({ hotel }) {

  return (
    <div className="hotel-card">

      <img src={hotel.image} alt={hotel.name} />

      <h2>{hotel.name}</h2>

      <p>Location: {hotel.location}</p>

      <p>Price: ₹{hotel.price} / Night</p>

      <p>Rating: ⭐ {hotel.rating}</p>

      <Link to={`/hotel/${hotel.id}`}>
        <button>View Details</button>
      </Link>

    </div>
  );
}

export default HotelCard;