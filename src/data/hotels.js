const hotels = [
  {
    id: 1,
    name: "Hotel Paradise",
    location: "Indore",
    price: 2500,
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800",
    description: "Beautiful hotel with comfortable rooms.",
    rooms: [
      { id: 1, type: "Single Room", price: 1500, available: 5 },
      { id: 2, type: "Double Room", price: 2500, available: 3 },
      { id: 3, type: "Deluxe Room", price: 3500, available: 2 }
    ]
  },

  {
    id: 2,
    name: "Royal Palace",
    location: "Bhopal",
    price: 3500,
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=800",
    description: "Luxury hotel with excellent service.",
    rooms: [
      { id: 1, type: "Single Room", price: 2000, available: 4 },
      { id: 2, type: "Double Room", price: 3500, available: 3 },
      { id: 3, type: "Luxury Room", price: 5000, available: 2 }
    ]
  },

  {
    id: 3,
    name: "Hotel Sunshine",
    location: "Ujjain",
    price: 1800,
    rating: 4.2,
    image: "https://images.unsplash.com/photo-1445019980597-93fa8acb246c?w=800",
    description: "Budget friendly comfortable hotel.",
    rooms: [
      { id: 1, type: "Single Room", price: 1000, available: 5 },
      { id: 2, type: "Double Room", price: 1800, available: 3 },
      { id: 3, type: "Deluxe Room", price: 2500, available: 1 }
    ]
  },

  {
    id: 4,
    name: "The Grand Palace",
    location: "Indore",
    price: 4000,
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800",
    description: "Experience luxury and comfort with beautiful rooms.",
    rooms: [
      { id: 1, type: "Single Room", price: 2500, available: 4 },
      { id: 2, type: "Double Room", price: 4000, available: 3 },
      { id: 3, type: "Luxury Room", price: 5500, available: 2 }
    ]
  },

  {
    id: 5,
    name: "Lake View Resort   ",
     location: "Bhopal",
    price: 3000,
    rating: 4.6,
    image: "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=800",
    description: "Beautiful resort with a relaxing atmosphere.",
    rooms: [
      { id: 1, type: "Single Room", price: 1800, available: 5 },
      { id: 2, type: "Double Room", price: 3000, available: 3 },
      { id: 3, type: "Deluxe Room", price: 4500, available: 2 }
    ]
  },

  {
    id: 6,
    name: "Hotel Royal Heritage",
    location: "Ujjain",
    price: 2800,
    rating: 4.4,
    image: "https://images.unsplash.com/photo-1564501049412-61c2a3083791?w=800",
    description: "Enjoy a peaceful and comfortable hotel stay.",
    rooms: [
      { id: 1, type: "Single Room", price: 1500, available: 4 },
      { id: 2, type: "Double Room", price: 2800, available: 3 },
      { id: 3, type: "Deluxe Room", price: 4000, available: 2 }
    ]
  }
];

export default hotels;