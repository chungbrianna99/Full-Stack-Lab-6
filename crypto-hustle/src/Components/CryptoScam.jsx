import React, { useEffect, useState } from "react";

const API_KEY = '22f11b62fb6a17a92c18753acb354b93e4790f34c442608db33725b2db1898b6';

const API_URL = `https://api.cryptoscamdb.org/v1/scams?api_key=${API_KEY}`;

const CryptoScam = () => {
  const [scams, setScams] = useState([]);

  useEffect(() => {
    const fetchScams = async () => {
      try {
        const response = await fetch(API_URL);
        const data = await response.json();
        if (data && data.result) {
          setScams(Object.values(data.result).slice(0, 10)); // Show only 10 scams
        }
      } catch (error) {
        console.error("Error fetching crypto scam data:", error);
      }
    };
    fetchScams();
  }, []);

  return (
    <div className="crypto-scam">
      <h2>Recent Crypto Scams</h2>
      <ul>
        {scams.length > 0 ? (
          scams.map((scam, index) => (
            <li key={index}>
              <strong>{scam.name}</strong> - {scam.category}
              <br />
              <a href={scam.url} target="_blank" rel="noopener noreferrer">
                {scam.url}
              </a>
            </li>
          ))
        ) : (
          <p>Loading scam data...</p>
        )}
      </ul>
    </div>
  );
};

export default CryptoScam;
