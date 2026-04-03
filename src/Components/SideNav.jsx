import React from "react";
import CryptoScam from "./CryptoScam"; // Import the CryptoScam component

const SideNav = () => {
  return (
    <div className="side-nav">
      <div className="side-nav-content">
       
        {/* You can add other navigation items here */}
        <ul>
                  </ul>
      </div>

      {/* Add the CryptoScam component to display recent scams */}
      <div className="crypto-scam-section">
        <CryptoScam />
      </div>
    </div>
  );
};

export default SideNav;
