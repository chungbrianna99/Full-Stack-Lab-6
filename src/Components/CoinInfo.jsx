import { Link } from "react-router";

const CoinInfo = ({ id, name, symbol, price, image }) => {
  const ticker = symbol?.toUpperCase() ?? "";
  return (
    <li className="coin-item">
      <Link to={`/coinDetails/${id}`} className="coin-link">
        <div className="coin-info">
          <img src={image} alt={name} width="30" height="30" />
          <span className="coin-name">
            <span>{name}</span>
            {ticker ? (
              <span className="coin-symbol"> ({ticker})</span>
            ) : null}
          </span>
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
