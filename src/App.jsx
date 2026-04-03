import React, { useState, useEffect } from "react";
import SideNav from "./Components/SideNav";
import CoinInfo from "./Components/CoinInfo";
import "./App.css";

// API URLs
const API_URL = 'https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=30&page=1&sparkline=false';
const API_KEY = import.meta.env.VITE_APP_API_KEY;

const App = () => {
  const [coins, setCoins] = useState([]);
  const [filteredResults, setFilteredResults] = useState([]);
  const [searchInput, setSearchInput] = useState("");
  const [loadingCrypto, setLoadingCrypto] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    // Fetch cryptocurrency data
    const fetchCryptoData = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data) {
          setCoins(data);
          setFilteredResults(data);
        } else {
          setError("No cryptocurrency data found.");
        }
      } catch (error) {
        setError("Error fetching cryptocurrency data.");
      } finally {
        setLoadingCrypto(false);
      }
    };

    fetchCryptoData();
  }, []);

  const searchItems = (searchValue) => {
    setSearchInput(searchValue);
    if (searchValue !== "") {
      const filteredData = coins.filter(
        (coin) =>
          coin.name.toLowerCase().includes(searchValue.toLowerCase()) ||
          coin.symbol.toLowerCase().includes(searchValue.toLowerCase())
      );
      setFilteredResults(filteredData);
    } else {
      setFilteredResults(coins);
    }
  };

  return (
    <div className="whole-page">
      <SideNav />
      <div className="main-content">
        <h1>My Crypto List</h1>
        <h2>By: Brianna Chung  Z#:Z23744895</h2>

        {/* Search Bar */}
        <input
          type="text"
          placeholder="Search..."
          value={searchInput}
          onChange={(e) => searchItems(e.target.value)}
          className="search-bar"
        />

        {/* Error Message */}
        {error && <p style={{ color: "red" }}>{error}</p>}

        {/* Crypto Data */}
        {loadingCrypto ? (
          <p>Loading cryptocurrencies...</p>
        ) : (
          <ul>
            {filteredResults.length > 0 ? (
              filteredResults.map((coin) => (
                <CoinInfo
                  key={coin.id}
                  name={coin.name}
                  symbol={coin.symbol}
                  price={coin.current_price || "Loading..."}
                  image={coin.image}
                />
              ))
            ) : (
              <p>No results found.</p>
            )}
          </ul>
        )}
      </div>
    </div>
  );
};

export default App;
