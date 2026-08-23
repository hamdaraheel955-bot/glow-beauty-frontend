
import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./Products.css";

function Products() {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");

    // ==========================================
    // LOAD PRODUCTS
    // ==========================================

    useEffect(() => {
        loadProducts();
    }, []);

    const loadProducts = async () => {
        try {
            setLoading(true);
            setError("");

            const response = await API.get("/api/products");

            console.log(
                "PRODUCTS RESPONSE:",
                response.data
            );

            const data = response.data;

            const productList =
                Array.isArray(data)
                    ? data
                    : data?.products ||
                      data?.data?.products ||
                      data?.data ||
                      data?.items ||
                      [];

            setProducts(
                Array.isArray(productList)
                    ? productList
                    : []
            );

        } catch (err) {
            console.error(
                "PRODUCTS ERROR:",
                err.response?.data || err
            );

            setError(
                err.response?.data?.message ||
                "Failed to load products"
            );

        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // IMAGE URL
    // ==========================================

    const getImageUrl = (image) => {
        if (!image) {
            return "/placeholder.jpg";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        return `http://localhost:3000/uploads/${image}`;
    };

    // ==========================================
    // CATEGORIES
    // ==========================================

    const categories = useMemo(() => {
        const categoryMap = {};

        products.forEach((product) => {
            const category =
                product.category ||
                "Other";

            if (!categoryMap[category]) {
                categoryMap[category] = 0;
            }

            categoryMap[category]++;
        });

        return Object.keys(categoryMap);
    }, [products]);

    // ==========================================
    // FILTER PRODUCTS
    // ==========================================

    const filteredProducts = useMemo(() => {
        if (selectedCategory === "All") {
            return products;
        }

        return products.filter(
            (product) =>
                String(product.category || "")
                    .toLowerCase() ===
                String(selectedCategory)
                    .toLowerCase()
        );
    }, [
        products,
        selectedCategory,
    ]);

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="products-loading">

                <div className="products-spinner"></div>

                <h3>
                    Loading Products...
                </h3>

                <p>
                    Discover your beauty favorites 💖
                </p>

            </div>
        );
    }

    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="products-page">

            {/* ======================================
                PAGE HERO
            ====================================== */}

            <section className="products-hero">

                <div className="products-hero-content">

                    <span className="products-small-title">
                        ✨ GLOW BEAUTY
                    </span>

                    <h1>
                        My Products
                    </h1>

                    <p>
                        Discover beautiful products
                        made for your perfect look 💖
                    </p>

                </div>

            </section>


            {/* ======================================
                CATEGORIES
            ====================================== */}

            <section className="categories-section">

                <div className="section-heading">

                    <span>
                        BEAUTY COLLECTION
                    </span>

                    <h2>
                        Categories
                    </h2>

                    <p>
                        Explore products by category
                    </p>

                </div>


                <div className="categories-grid">

                    {/* ALL */}

                    <button
                        type="button"
                        className={`category-card ${
                            selectedCategory === "All"
                                ? "active"
                                : ""
                        }`}
                        onClick={() =>
                            setSelectedCategory("All")
                        }
                    >

                        <div className="category-icon">
                            ✨
                        </div>

                        <h3>
                            All Products
                        </h3>

                        <p>
                            {products.length} Products
                        </p>

                    </button>


                    {/* FOUR / OTHER CATEGORIES */}

                    {categories
                        .slice(0, 4)
                        .map((category) => {

                            const count =
                                products.filter(
                                    (product) =>
                                        String(
                                            product.category ||
                                            ""
                                        ).toLowerCase() ===
                                        String(
                                            category
                                        ).toLowerCase()
                                ).length;

                            const icon =
                                category
                                    .toLowerCase()
                                    .includes("lip")
                                    ? "💄"
                                    : category
                                          .toLowerCase()
                                          .includes("foundation")
                                    ? "✨"
                                    : category
                                          .toLowerCase()
                                          .includes("mascara")
                                    ? "👁️"
                                    : category
                                          .toLowerCase()
                                          .includes("blush")
                                    ? "🌸"
                                    : "💖";

                            return (
                                <button
                                    type="button"
                                    key={category}
                                    className={`category-card ${
                                        selectedCategory ===
                                        category
                                            ? "active"
                                            : ""
                                    }`}
                                    onClick={() =>
                                        setSelectedCategory(
                                            category
                                        )
                                    }
                                >

                                    <div className="category-icon">
                                        {icon}
                                    </div>

                                    <h3>
                                        {category}
                                    </h3>

                                    <p>
                                        {count} Products
                                    </p>

                                </button>
                            );
                        })}

                </div>

            </section>


            {/* ======================================
                ERROR
            ====================================== */}

            {error && (
                <div className="products-error">

                    <span>
                        ⚠️
                    </span>

                    <p>
                        {error}
                    </p>

                    <button
                        onClick={loadProducts}
                    >
                        Try Again
                    </button>

                </div>
            )}


            {/* ======================================
                PRODUCTS
            ====================================== */}

            {!error && (
                <section className="all-products-section">

                    <div className="products-section-header">

                        <div>

                            <span>
                                OUR COLLECTION
                            </span>

                            <h2>
                                {selectedCategory === "All"
                                    ? "All Products"
                                    : selectedCategory}
                            </h2>

                            <p>
                                {filteredProducts.length}{" "}
                                {filteredProducts.length === 1
                                    ? "Product"
                                    : "Products"}{" "}
                                available
                            </p>

                        </div>

                        <button
                            type="button"
                            className="show-all-btn"
                            onClick={() =>
                                setSelectedCategory(
                                    "All"
                                )
                            }
                        >
                            View All
                        </button>

                    </div>


                    {/* EMPTY */}

                    {filteredProducts.length === 0 ? (

                        <div className="products-empty">

                            <div>
                                💄
                            </div>

                            <h2>
                                No Products Found
                            </h2>

                            <p>
                                There are no products
                                in this category yet.
                            </p>

                            <button
                                onClick={() =>
                                    setSelectedCategory(
                                        "All"
                                    )
                                }
                            >
                                View All Products
                            </button>

                        </div>

                    ) : (

                        <div className="products-grid">

                            {filteredProducts.map(
                                (product) => {

                                    const price =
                                        Number(
                                            product.price
                                        ) || 0;

                                    return (

                                        <article
                                            className="product-card"
                                            key={
                                                product.id
                                            }
                                        >

                                            {/* IMAGE */}

                                            <Link
                                                to={`/products/${product.id}`}
                                                className="product-image-link"
                                            >

                                                <div className="product-image-wrapper">

                                                    <img
                                                        src={getImageUrl(
                                                            product.image
                                                        )}
                                                        alt={
                                                            product.name
                                                        }
                                                        className="product-image"
                                                        onError={(
                                                            e
                                                        ) => {
                                                            e.currentTarget.onerror =
                                                                null;

                                                            e.currentTarget.src =
                                                                "/placeholder.jpg";
                                                        }}
                                                    />

                                                    <span className="product-view-label">
                                                        View Product
                                                    </span>

                                                </div>

                                            </Link>


                                            {/* DETAILS */}

                                            <div className="product-card-content">

                                                <span className="product-category-label">
                                                    {product.category ||
                                                        "Beauty"}
                                                </span>

                                                <h3>
                                                    {product.name}
                                                </h3>


                                                {product.shade && (
                                                    <p className="product-shade-text">
                                                        Shade:{" "}
                                                        <strong>
                                                            {
                                                                product.shade
                                                            }
                                                        </strong>
                                                    </p>
                                                )}


                                                <div className="product-card-bottom">

                                                    <strong className="product-price">
                                                        Rs.{" "}
                                                        {price.toLocaleString(
                                                            "en-PK",
                                                            {
                                                                minimumFractionDigits:
                                                                    2,
                                                                maximumFractionDigits:
                                                                    2,
                                                            }
                                                        )}
                                                    </strong>

                                                </div>


                                                {/* ONLY VIEW PRODUCT */}

                                                <Link
                                                    to={`/products/${product.id}`}
                                                    className="view-product-btn"
                                                >
                                                    👁️ View Product
                                                </Link>

                                            </div>

                                        </article>

                                    );
                                }
                            )}

                        </div>

                    )}

                </section>
            )}

        </div>
    );
}

export default Products;

