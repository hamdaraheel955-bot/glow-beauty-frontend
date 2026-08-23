import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./Home.css";

function Home() {

    // =====================================================
    // SCROLL ANIMATION
    // =====================================================

    useEffect(() => {

        const elements =
            document.querySelectorAll(".scroll-animate");

        const observer =
            new IntersectionObserver(
                (entries) => {

                    entries.forEach((entry) => {

                        if (entry.isIntersecting) {

                            entry.target.classList.add(
                                "show-animation"
                            );

                        }

                    });

                },
                {
                    threshold: 0.12
                }
            );

        elements.forEach((element) => {
            observer.observe(element);
        });

        return () => {
            observer.disconnect();
        };

    }, []);


    return (

        <div className="home-page">

            {/* =================================================
                FLOATING BACKGROUND PRODUCTS
            ================================================= */}

            <div className="floating-products">

                {/* LIPSTICK */}

                <img
                    className="floating-product lipstick"
                    src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=300&q=80"
                    alt=""
                />


                {/* MASCARA */}

                <img
                    className="floating-product mascara"
                    src="https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=300&q=80"
                    alt=""
                />


                {/* BLUSH */}

                <img
                    className="floating-product blush"
                    src="https://images.unsplash.com/photo-1596462502278-27bfdc403348?auto=format&fit=crop&w=300&q=80"
                    alt=""
                />


                {/* FOUNDATION */}

                <img
                    className="floating-product foundation"
                    src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=300&q=80"
                    alt=""
                />

            </div>


            {/* =================================================
                HERO
            ================================================= */}

            <section className="hero-section">

                <div className="hero-content scroll-animate">

                    <span className="hero-small-title">
                        ✨ YOUR BEAUTY • YOUR STYLE ✨
                    </span>

                    <h1>
                        🌸 Welcome to Glow Beauty
                    </h1>

                    <p>
                        Discover premium cosmetics that enhance
                        your natural beauty. From luxurious
                        lipsticks to flawless foundations,
                        Glow Beauty brings you elegance,
                        confidence, and style every day.
                    </p>

                    <Link
                        to="/products"
                        className="shop-btn"
                    >
                        🛍 Shop Now
                    </Link>

                </div>

            </section>


            {/* =================================================
                FEATURED COLLECTIONS
            ================================================= */}

            <section className="featured-section">

                <h2 className="scroll-animate">
                    💖 Featured Collections
                </h2>

                <p className="featured-subtitle scroll-animate">
                    Discover beautiful essentials for your perfect
                    beauty look.
                </p>


                <div className="featured-grid">


                    {/* =================================================
                        01 LIPSTICK
                    ================================================= */}

                    <div className="featured-card scroll-animate">

                        <div className="featured-image-box">

                            <img
                                src="https://images.unsplash.com/photo-1586495777744-4413f21062fa?auto=format&fit=crop&w=900&q=85"
                                alt="Luxury Lipstick"
                                loading="lazy"
                            />

                        </div>


                        <div className="card-content">

                            <span className="collection-number">
                                01
                            </span>

                            <span className="collection-category">
                                💄 LIP BEAUTY
                            </span>

                            <h3>
                                💄 Luxury Lipstick
                            </h3>

                            <p>
                                Rich matte and glossy lipstick
                                shades with smooth texture,
                                long-lasting color, and
                                moisturizing ingredients for
                                beautiful lips.
                            </p>

                            <Link
                                to="/products"
                                className="collection-link"
                            >
                                Explore Collection →
                            </Link>

                        </div>

                    </div>


                    {/* =================================================
                        02 FOUNDATION
                    ================================================= */}

                    <div className="featured-card scroll-animate">

                        <div className="featured-image-box">

                            <img
                                src="https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9?auto=format&fit=crop&w=900&q=85"
                                alt="Flawless Foundation"
                                loading="lazy"
                            />

                        </div>


                        <div className="card-content">

                            <span className="collection-number">
                                02
                            </span>

                            <span className="collection-category">
                                ✨ FACE BEAUTY
                            </span>

                            <h3>
                                ✨ Flawless Foundation
                            </h3>

                            <p>
                                Lightweight foundation that
                                blends beautifully for a smooth,
                                natural and radiant complexion.
                            </p>

                            <Link
                                to="/products"
                                className="collection-link"
                            >
                                Explore Collection →
                            </Link>

                        </div>

                    </div>


                    {/* =================================================
                        03 MASCARA
                    ================================================= */}

                    <div className="featured-card scroll-animate">

                        <div className="featured-image-box">

                            <img
                                src="https://images.unsplash.com/photo-1631214524020-7e18db9a8f92?auto=format&fit=crop&w=900&q=85"
                                alt="Volume Mascara"
                                loading="lazy"
                            />

                        </div>


                        <div className="card-content">

                            <span className="collection-number">
                                03
                            </span>

                            <span className="collection-category">
                                👁 EYE BEAUTY
                            </span>

                            <h3>
                                👁 Volume Mascara
                            </h3>

                            <p>
                                Give your lashes extra volume,
                                length and definition for
                                expressive and beautiful eyes.
                            </p>

                            <Link
                                to="/products"
                                className="collection-link"
                            >
                                Explore Collection →
                            </Link>

                        </div>

                    </div>


                    {/* =================================================
                        04 BLUSH
                    ================================================= */}

                    <div className="featured-card scroll-animate">

                        <div className="featured-image-box blush-image">

                            <img
                                src="https://images.unsplash.com/photo-1512496015851-a90fb38ba796?auto=format&fit=crop&w=900&q=85"
                                alt="Soft Blush"
                                loading="lazy"
                            />

                        </div>


                        <div className="card-content">

                            <span className="collection-number">
                                04
                            </span>

                            <span className="collection-category">
                                🌸 CHEEK BEAUTY
                            </span>

                            <h3>
                                🌸 Soft Blush
                            </h3>

                            <p>
                                Silky blush that blends smoothly
                                to create a fresh, healthy glow
                                and naturally beautiful finish.
                            </p>

                            <Link
                                to="/products"
                                className="collection-link"
                            >
                                Explore Collection →
                            </Link>

                        </div>

                    </div>

                </div>

            </section>


            {/* =================================================
                BEAUTY TRENDS
            ================================================= */}

            <section className="trends-section">

                <h2 className="scroll-animate">
                    ⭐ Latest Beauty Trends
                </h2>


                <div className="trends-grid">


                    <div className="trend-card scroll-animate">

                        <div className="trend-icon">
                            💋
                        </div>

                        <h4>
                            Matte Makeup
                        </h4>

                        <p>
                            Elegant matte makeup is perfect
                            for daily wear and gives a soft
                            premium finish.
                        </p>

                    </div>


                    <div className="trend-card scroll-animate">

                        <div className="trend-icon">
                            ✨
                        </div>

                        <h4>
                            Natural Glow
                        </h4>

                        <p>
                            Lightweight products help create
                            healthy, radiant skin without
                            feeling heavy.
                        </p>

                    </div>


                    <div className="trend-card scroll-animate">

                        <div className="trend-icon">
                            👁
                        </div>

                        <h4>
                            Bold Eyes
                        </h4>

                        <p>
                            Volumizing mascara and soft
                            eyeliner create expressive
                            and beautiful eyes.
                        </p>

                    </div>


                    <div className="trend-card scroll-animate">

                        <div className="trend-icon">
                            🌸
                        </div>

                        <h4>
                            Soft Pink Look
                        </h4>

                        <p>
                            Pink blush and nude lipstick
                            create a fresh, youthful,
                            stylish appearance.
                        </p>

                    </div>

                </div>

            </section>


            {/* =================================================
                WHY CHOOSE
            ================================================= */}

            <section className="why-section">

                <h2 className="scroll-animate">
                    💖 Why Choose Glow Beauty?
                </h2>


                <div className="why-grid">


                    <div className="why-card scroll-animate">

                        <div className="why-icon">
                            🌸
                        </div>

                        <h4>
                            Premium Quality
                        </h4>

                        <p>
                            High-quality beauty products
                            made with carefully selected
                            ingredients.
                        </p>

                    </div>


                    <div className="why-card scroll-animate">

                        <div className="why-icon">
                            🚚
                        </div>

                        <h4>
                            Fast Delivery
                        </h4>

                        <p>
                            Get your favorite beauty products
                            delivered quickly and safely.
                        </p>

                    </div>


                    <div className="why-card scroll-animate">

                        <div className="why-icon">
                            💯
                        </div>

                        <h4>
                            100% Original
                        </h4>

                        <p>
                            Every product is genuine and
                            carefully checked for quality.
                        </p>

                    </div>


                    <div className="why-card scroll-animate">

                        <div className="why-icon">
                            🎁
                        </div>

                        <h4>
                            Best Offers
                        </h4>

                        <p>
                            Enjoy exciting discounts,
                            seasonal sales, and exclusive
                            beauty deals.
                        </p>

                    </div>

                </div>

            </section>


            {/* =================================================
                CONTACT
            ================================================= */}

            <section className="contact-section">

                <div className="contact-content">

                    <h2 className="scroll-animate">
                        📞 Contact Us
                    </h2>

                    <p className="scroll-animate">
                        📧 support@glowbeauty.com
                    </p>

                    <p className="scroll-animate">
                        📱 +92 300 1234567
                    </p>

                    <p className="scroll-animate">
                        📍 Lahore, Pakistan
                    </p>

                </div>

            </section>

        </div>
    );
}

export default Home;