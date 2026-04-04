import React, { useState, useEffect } from "react";
import { useParams } from "react-router";
import CoinChart from "./Coincharts";

const CoinDetail = () => {
  const { symbol } = useParams(); // Get the coin's symbol from the URL
  const [coinDetails, setCoinDetails] = useState(null);

  useEffect(() => {
    const fetchCoinDetails = async () => {
      try {
        const response = await fetch(`https://api.coingecko.com/api/v3/coins/${symbol}`);
        const data = await response.json();
        setCoinDetails(data);
      } catch (error) {
        console.error("Error fetching coin details:", error);
      }
    };

    if (symbol) {
      fetchCoinDetails();
    }
  }, [symbol]);

  return (
    <div>
      {coinDetails ? (
        <>
          <h1>{coinDetails.name} ({coinDetails.symbol.toUpperCase()})</h1>
          <img src={coinDetails.image.large} alt={coinDetails.name} width="150" />
          <p>{coinDetails.description?.en || "No description available."}</p>
          <table border="1">
            <tbody>
              <tr><td>Launch Date</td><td>{coinDetails.genesis_date || "Unknown"}</td></tr>
              <tr><td>Market Cap</td><td>${coinDetails.market_data?.market_cap?.usd || "N/A"}</td></tr>
              <tr><td>24h Volume</td><td>${coinDetails.market_data?.total_volume?.usd || "N/A"}</td></tr>
              <tr><td>24h High</td><td>${coinDetails.market_data?.high_24h?.usd || "N/A"}</td></tr>
              <tr><td>24h Low</td><td>${coinDetails.market_data?.low_24h?.usd || "N/A"}</td></tr>
            </tbody>
          </table>
            <h2>Price Chart (Last 30 Days)</h2>
            <CoinChart symbol={coinDetails.symbol} />
        </>
      ) : (
        <p>Loading...</p>
      )}
    </div>
  );
};

export default CoinDetail;

