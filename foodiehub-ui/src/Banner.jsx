<<<<<<< HEAD
// import React from 'react'
=======
// import React from 'react'
>>>>>>> 2ef75d5 (Update React tasks and fix FoodieHub components)
// import ReactDOM from 'react-dom/client'
import './Banner.css'

function Banner(){
    return (
        <>
        <section className="banner">
            <div className="banner-content">
                <h1>
                    Delicious Food,
                    <span> Delivered Fresh!</span>
                </h1>
                <p>
                    Discover your favourite meals from the best
                    restaurants around you. Fresh, tasty and
                    delivered right to your doorstep.
                </p>
                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search for your favourite food..."
                    />
                    <button>Search</button>
                </div>
            </div>
            <div className="banner-image">
                <img
                    src="https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?q=80&w=1488&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D"
                    alt="Delicious burger"
                />
            </div>
        </section>
        </>
    );
}
export default Banner;
