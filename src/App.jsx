import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";

const App = () => {
  const [coins, setCoins] = useState([]);

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch("https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd");
        const data = await response.json();
        setCoins(data);
      } catch (error) {
        console.error("Error fetching coins:", error);
      }
    };

    fetchCoins();
  }, []);

  return (
    <div>
      <h1>My Crypto List</h1>
      <h2>By: Brianna Chung Z23744895</h2>
      <ul>
        {coins.map((coin) => (
          <li key={coin.id}>
            <Link style={{ color: "white" }} to={`/coinDetails/${coin.id}`}>
              {coin.name} - ${coin.current_price} USD
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;
