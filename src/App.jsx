import { useState } from "react";
import "./App.css";

function App() {
  const [orders, setOrders] = useState(0);
  const [search, setSearch] = useState("");

  const restaurants = [
    {
      name: "Pizza Hut",
      food: "Pizza, Burger, Pasta",
      rating: "4.5 ⭐",
      time: "30 mins",
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=500",
    },
    {
      name: "KFC",
      food: "Chicken, Burgers",
      rating: "4.3 ⭐",
      time: "25 mins",
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1562967916-eb82221dfb92?w=500",
    },
    {
      name: "Domino's",
      food: "Pizza, Garlic Bread",
      rating: "4.6 ⭐",
      time: "20 mins",
      status: "Open",
      image:
        "https://images.unsplash.com/photo-1514326640560-7d063ef2aed5?w=500",
    },
  ];

  const filteredRestaurants = restaurants.filter((restaurant) =>
    restaurant.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      <h1>🍔 Food Delivery App</h1>

      <h2>Total Orders: {orders}</h2>

      <input
        type="text"
        placeholder="Search Restaurant..."
        className="search"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <div className="cards">
        {filteredRestaurants.length > 0 ? (
          filteredRestaurants.map((restaurant, index) => (
            <div className="card" key={index}>
              <img src={restaurant.image} alt={restaurant.name} />

              <h2>{restaurant.name}</h2>

              <p>{restaurant.food}</p>

              <h3>{restaurant.rating}</h3>

              <p>⏱ {restaurant.time}</p>

              <span className="status">
                {restaurant.status}
              </span>

              <button
                onClick={() => {
                  setOrders(orders + 1);
                  alert(`Order placed from ${restaurant.name}`);
                }}
              >
                Order Now
              </button>
            </div>
          ))
        ) : (
          <h2>No Restaurant Found 😔</h2>
        )}
      </div>

      <footer>
        © 2026 Food Delivery App
      </footer>
    </div>
  );
}

export default App;