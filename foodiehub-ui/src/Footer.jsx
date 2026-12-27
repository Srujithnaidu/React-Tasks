
// import React from "react";
import "./Footer.css";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-container">
                <div className="footer-about">
                    <h2>Foodie<span>Hub</span></h2>
                    <p>
                        Your favourite food, delivered fresh
                        to your doorstep. Enjoy delicious meals
                        from the best restaurants around you.
                    </p>
                </div>
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li>Home</li>
                        <li>Menu</li>
                        <li>About</li>
                        <li>Contact</li>
                    </ul>
                </div>
                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p>Email: support@foodiehub.com</p>
                    <p>Phone: +91 98765 43210</p>
                    <p>Location: Hyderabad, India</p>
                </div>
                <div className="footer-social">
                    <h3>Follow Us</h3>
                    <p>Instagram</p>
                    <p>Facebook</p>
                    <p>Twitter</p>
                </div>
            </div>
            <div className="footer-bottom">
                <p>
                    © 2026 FoodieHub. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
export default Footer;
