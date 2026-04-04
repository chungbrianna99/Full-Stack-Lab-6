import React, { useEffect, useState } from "react";
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from "recharts";

const API_KEY = import.meta.env.VITE_APP_API_KEY;

const CoinChart = ({ symbol }) => {
  const [histData, setHistData] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const getCoinHist = async () => {
      try {
        const response = await fetch(
          `https://min-api.cryptocompare.com/data/v2/histoday?fsym=${symbol.toUpperCase()}&tsym=USD&limit=30&api_key=${API_KEY}`
        );
        const data = await response.json();

        if (data.Response === "Success" && data.Data && data.Data.Data) {
          const cleanedData = data.Data.Data.map((item) => ({
            time: new Date(item.time * 1000).toLocaleDateString("en-US"),
            price: item.close,
          }));
          setHistData(cleanedData);
        } else {
          throw new Error("Invalid API response");
        }
      } catch (err) {
        console.error("Error fetching historical data:", err);
        setError("Failed to load chart data.");
      } finally {
        setLoading(false);
      }
    };

    getCoinHist();
  }, [symbol]);

  if (loading) return <p>Loading chart...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={histData}>
        <XAxis dataKey="time" />
        <YAxis />
        <Tooltip />
        <Line type="monotone" dataKey="price" stroke="#8884d8" />
      </LineChart>
    </ResponsiveContainer>
  );
};

export default CoinChart;