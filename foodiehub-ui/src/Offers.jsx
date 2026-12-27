
// import React from "react";
import "./Offers.css";

function Offers() {
    return (
        <section className="offers">
            <div className="offer-content">
                <h2>Special Offer!</h2>
                <h1>20% OFF</h1>
                <p>
                    Enjoy delicious meals at amazing prices.
                    Get 20% discount on your first order.
                </p>
                <button className="offer-btn">
                    Order Now
                </button>
            </div>
            <div className="offer-image">
                <img
                    src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600"
                    alt="Delicious burger"
                />
            </div>
        </section>
    );
}
export default Offers;
