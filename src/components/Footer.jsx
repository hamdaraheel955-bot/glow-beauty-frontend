import { Link } from "react-router-dom";
import "./Footer.css";

function Footer() {
    return (
        <footer className="main-footer">

            <div className="footer-container">

                {/* ==============================
                    BRAND
                ============================== */}

                <div className="footer-box">

                    <h3>
                        🌸 Glow Beauty
                    </h3>

                    <p>
                        Discover premium beauty products
                        designed to make you feel confident,
                        beautiful, and glowing every day.
                    </p>

                    <p>
                        💖 Beauty • Elegance • Confidence
                    </p>

                </div>


                {/* ==============================
                    QUICK LINKS
                ============================== */}

                <div className="footer-box">

                    <h4>
                        Quick Links
                    </h4>

                    <Link to="/">
                        🏠 Home
                    </Link>

                    <Link to="/products">
                        🛍 Products
                    </Link>

                    <Link to="/wishlist">
                        ❤️ Wishlist
                    </Link>

                    <Link to="/cart">
                        🛒 Cart
                    </Link>

                </div>


                {/* ==============================
                    CUSTOMER
                ============================== */}

                <div className="footer-box">

                    <h4>
                        Customer
                    </h4>

                    <Link to="/orders">
                        📦 My Orders
                    </Link>

                    <Link to="/profile">
                        👤 My Profile
                    </Link>

                    <Link to="/recently-viewed">
                        👀 Recently Viewed
                    </Link>

                    <Link to="/beauty-assistant">
                        ✨ Beauty Assistant
                    </Link>

                </div>


                {/* ==============================
                    CONTACT
                ============================== */}

                <div className="footer-box">

                    <h4>
                        Contact Us
                    </h4>

                    <p>
                        📧 support@glowbeauty.com
                    </p>

                    <p>
                        📱 +92 300 1234567
                    </p>

                    <p>
                        📍 Lahore, Pakistan
                    </p>

                    <p>
                        🕐 Mon - Sat: 9 AM - 8 PM
                    </p>

                </div>

            </div>


            {/* ==============================
                FOOTER BOTTOM
            ============================== */}

            <div className="footer-bottom">

                <p>
                    © {new Date().getFullYear()} Glow Beauty.
                    All Rights Reserved. 💖
                </p>

            </div>

        </footer>
    );
}

export default Footer;