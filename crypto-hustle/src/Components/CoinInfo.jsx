import React from "react";

const CoinInfo = ({ name, symbol, price, image }) => {
  return (
    <li className="coin-item">
      <img src={image} alt={name} className="coin-icon" />
      {name} <span className="tab"></span> ${price.toFixed(2)} USD
    </li>
  );
};

export default CoinInfo;
