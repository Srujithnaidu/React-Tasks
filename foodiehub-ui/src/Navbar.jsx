<<<<<<< HEAD
//import React from 'react'
=======
// import React from 'react'
>>>>>>> 2ef75d5 (Update React tasks and fix FoodieHub components)
// import ReactDOM from 'react-dom/client'
import "./Navbar.css";

function Navbar(){
    return (
        <>
        <nav className="navbar">
            <div className="logo">
                Foodie<span>Hub</span>
            </div>
            <ul className="nav-links">
                <li>Home</li>
                <li>Menu</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
            <button className="login-btn">
                Login
            </button>
        </nav>
        </>
    );
}

export default Navbar;
