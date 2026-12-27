// import React from "react";
// import ReactDOM from 'react-dom/client'
import './Categories.css'

function Categories(){
    const categories = [
        {
            id: 1,
            name: "Pizza",
            image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?w=400"
        },
        {
            id: 2,
            name: "Burgers",
            image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=400"
        },
        {
            id: 3,
            name: "Biryani",
            image: "https://media.istockphoto.com/photos/chicken-biryani14-picture-id501137061?b=1&k=20&m=501137061&s=170667a&w=0&h=T6CgR3kp9tUWngOtNgxK32V56TuYaemczkrdnyOoQk0="
        },
        {
            id: 4,
            name: "Desserts",
            image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400"
        }
        ];
    return (
        <>
        <section className="categories">
            <h2>Explore Categories</h2>
            <p className="category-description">
                Discover your favourite food from our popular categories.
            </p>
            <div className="category-container">
                {categories.map((category) => (
                    <div className="category-card" key={category.id}>
                        <img
                            src={category.image}
                            alt={category.name}
                        />
                        <h3>{category.name}</h3>
                    </div>
                ))}
            </div>
        </section>
        </>
    );
}
export default Categories;