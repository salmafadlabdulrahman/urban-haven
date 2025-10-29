import React from "react";
import "../styles/home.css";
import Navbar from "./Navbar";

const Header = () => {
  return (
    <div className="header-text">
      <Navbar />

      <section className="header-content">
        <h1>Simplifying Property Buying, Selling, and Renting</h1>
        <p className="header-moto">
          Your life evolves, and your home should too. We design flexible living
          spaces that adapt to your current needs, ensuring comfort,
          functionality, and style at every stage of life.
        </p>
        <button className="explore-btn">Explore Listings</button>
      </section>
    </div>
  );
};

export default Header;
