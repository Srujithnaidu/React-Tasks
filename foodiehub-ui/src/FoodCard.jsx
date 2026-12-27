
// import React from "react";
import "./FoodCard.css";

function FoodCard() {

    let foods = [
        {
            id: 1,
            name: "Margherita Pizza",
            price: "₹249",
            rating: "4.5",
            image: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=500"
        },
        {
            id: 2,
            name: "Cheese Burger",
            price: "₹179",
            rating: "4.7",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500"
        },
        {
            id: 3,
            name: "Chicken Biryani",
            price: "₹299",
            rating: "4.8",
            image: "https://img.freepik.com/premium-photo/delicious-spicy-indian-hyderbadi-biryani-image_1197144-1749.jpg"
        },
        {
            id: 4,
            name: "Chocolate Cake",
            price: "₹149",
            rating: "4.6",
            image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=500"
        }
    ];

    return (
        <section className="food-section">

            <h2>Popular Dishes</h2>
            <p className="food-description">
                Taste the most loved dishes from our menu.
            </p>
            <div className="food-container">
                {foods.map((food) => (
                    <div className="food-card" key={food.id}>
                        <img src={food.image} alt={food.name} />
                        <div className="food-details">
                            <h3>{food.name}</h3>
                            <div className="food-info">
                                <span className="food-price">
                                    {food.price}
                                </span>
                                <span className="food-rating">
                                    ★ {food.rating}
                                </span>
                            </div>
                            <button className="order-btn">
                                Order Now
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
export default FoodCard;
