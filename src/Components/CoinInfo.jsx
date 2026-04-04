import { Link } from "react-router-dom";
import "./CoinInfo.css"; // Assuming you create a separate CSS file for styling

const CoinInfo = ({ symbol, name, price, image }) => {
  return (
    <li className="coin-item">
      <Link to={`/coinDetails/${symbol}`} className="coin-link">
        <div className="coin-info">
          <img src={image} alt={name} width="30" height="30" />
          <span className="coin-name">{name}</span>
          <span className="tab"></span>
          <span className="coin-price">
            {price && price !== "N/A" ? `$${price} USD` : 'Price not available'}
          </span>
        </div>
      </Link>
    </li>
  );
};

export default CoinInfo;
