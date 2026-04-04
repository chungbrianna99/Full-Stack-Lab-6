// routes/NotFound.js

import { Link } from "react-router-dom";

const NotFound = () => {
  return (
    <div style={{ textAlign: "center", color: "white", padding: "20px" }}>
      <h1>404 - Page Not Found</h1>
      <p>Oops! The page you're looking for doesn't exist.</p>
      <p>
        <Link to="/" style={{ color: "#00f" }}>
          Go back to Home Page
        </Link>
      </p>
    </div>
  );
};

export default NotFound;
