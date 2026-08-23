import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./ProductDetails.css";

function ProductDetails() {
    const { id } = useParams();
    const navigate = useNavigate();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [quantity, setQuantity] = useState(1);
    const [addingCart, setAddingCart] = useState(false);
    const [addingWishlist, setAddingWishlist] = useState(false);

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
    // FETCH PRODUCT
    // ==========================================

    useEffect(() => {
        fetchProduct();
    }, [id]);

    const fetchProduct = async () => {
        try {
            setLoading(true);

            const response = await API.get(
                `/api/products/${id}`
            );

            console.log(
                "PRODUCT DETAILS:",
                response.data
            );

            const productData =
                response.data?.product ||
                response.data?.data ||
                response.data;

            if (!productData) {
                setProduct(null);
                return;
            }

            setProduct(productData);

            // Save recently viewed
            saveRecentlyViewed(productData);

        } catch (error) {
            console.error(
                "PRODUCT DETAILS ERROR:",
                error.response?.data || error
            );

            setProduct(null);

        } finally {
            setLoading(false);
        }
    };

    // ==========================================
    // RECENTLY VIEWED
    // ==========================================

    const saveRecentlyViewed = (productData) => {
        try {
            const stored =
                localStorage.getItem(
                    "recentlyViewed"
                );

            let recentlyViewed = [];

            if (stored) {
                recentlyViewed = JSON.parse(stored);
            }

            recentlyViewed = recentlyViewed.filter(
                (item) =>
                    Number(item.id) !==
                    Number(productData.id)
            );

            recentlyViewed.unshift(productData);

            recentlyViewed =
                recentlyViewed.slice(0, 10);

            localStorage.setItem(
                "recentlyViewed",
                JSON.stringify(recentlyViewed)
            );

        } catch (error) {
            console.error(
                "RECENTLY VIEWED ERROR:",
                error
            );
        }
    };

    // ==========================================
    // ADD TO CART
    // ==========================================

    const addToCart = async () => {
        try {
            const token =
                localStorage.getItem("token");

            if (!token) {
                alert("Please login first.");
                navigate("/login");
                return;
            }

            setAddingCart(true);

            await API.post(
                "/api/cart",
                {
                    product_id: Number(product.id),
                    quantity: Number(quantity),
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            alert(
                "✅ Product added to cart successfully!"
            );

        } catch (error) {
            console.error(
                "ADD CART ERROR:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Failed to add product to cart."
            );

        } finally {
            setAddingCart(false);
        }
    };

    // ==========================================
    // ADD TO WISHLIST
    // ==========================================

    const addToWishlist = async () => {
        try {
            const token =
                localStorage.getItem("token");

            if (!token) {
                alert("Please login first.");
                navigate("/login");
                return;
            }

            setAddingWishlist(true);

            await API.post(
                "/api/wishlist",
                {
                    product_id:
                        Number(product.id),
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,
                    },
                }
            );

            alert(
                "❤️ Product added to wishlist!"
            );

        } catch (error) {
            console.error(
                "WISHLIST ERROR:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                "Failed to add product to wishlist."
            );

        } finally {
            setAddingWishlist(false);
        }
    };

    // ==========================================
    // PLACE ORDER DIRECTLY
    // ==========================================

    const placeOrder = () => {
        const token =
            localStorage.getItem("token");

        if (!token) {
            alert("Please login first.");
            navigate("/login");
            return;
        }

        const price =
            Number(product.price) || 0;

        const total =
            price * Number(quantity);

        // Directly open checkout
        navigate("/checkout", {
            state: {
                total: total,

                subtotal: total,

                directOrder: true,

                product: {
                    id: Number(product.id),
                    name: product.name,
                    price: price,
                    quantity: Number(quantity),
                    image: product.image,
                    shade: product.shade || "",
                },

                quantity: Number(quantity),
            },
        });
    };

    // ==========================================
    // QUANTITY DECREASE
    // ==========================================

    const decreaseQuantity = () => {
        setQuantity((previous) =>
            Math.max(1, previous - 1)
        );
    };

    // ==========================================
    // QUANTITY INCREASE
    // ==========================================

    const increaseQuantity = () => {
        setQuantity((previous) =>
            previous + 1
        );
    };

    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {
        return (
            <div className="product-details-loading">

                <div className="product-details-spinner"></div>

                <h3>
                    Loading Product...
                </h3>

                <p>
                    Please wait 💖
                </p>

            </div>
        );
    }

    // ==========================================
    // PRODUCT NOT FOUND
    // ==========================================

    if (!product) {
        return (
            <div className="product-not-found">

                <div className="not-found-icon">
                    💄
                </div>

                <h2>
                    Product Not Found
                </h2>

                <p>
                    Sorry, this beauty product
                    could not be found.
                </p>

                <button
                    className="continue-shopping-main"
                    onClick={() =>
                        navigate("/products")
                    }
                >
                    ← Continue Shopping
                </button>

            </div>
        );
    }

    // ==========================================
    // PRICE
    // ==========================================

    const productPrice =
        Number(product.price) || 0;

    const totalPrice =
        productPrice * quantity;

    // ==========================================
    // PAGE
    // ==========================================

    return (
        <div className="product-details-page">

            {/* ======================================
                BREADCRUMB
            ====================================== */}

            <div className="product-breadcrumb">

                <button
                    onClick={() =>
                        navigate("/products")
                    }
                >
                    Products
                </button>

                <span>
                    /
                </span>

                <span>
                    {product.name}
                </span>

            </div>


            {/* ======================================
                PRODUCT CARD
            ====================================== */}

            <div className="product-details-card">

                {/* ==================================
                    IMAGE
                ================================== */}

                <div className="product-image-section">

                    <div className="product-image-box">

                        <img
                            src={getImageUrl(
                                product.image
                            )}
                            alt={
                                product.name
                            }
                            className="product-details-image"
                            onError={(e) => {
                                e.currentTarget.onerror =
                                    null;

                                e.currentTarget.src =
                                    "/placeholder.jpg";
                            }}
                        />

                    </div>

                </div>


                {/* ==================================
                    DETAILS
                ================================== */}

                <div className="product-info-section">

                    <span className="product-details-label">
                        GLOW BEAUTY
                    </span>

                    <h1>
                        {product.name}
                    </h1>


                    {product.category && (
                        <div className="product-category">
                            {product.category}
                        </div>
                    )}


                    {/* SHADE */}

                    {product.shade && (
                        <div className="product-shade">

                            <span>
                                Shade
                            </span>

                            <strong>
                                {product.shade}
                            </strong>

                        </div>
                    )}


                    {/* PRICE */}

                    <div className="product-price">

                        Rs.{" "}
                        {productPrice.toLocaleString(
                            "en-PK",
                            {
                                minimumFractionDigits: 2,
                                maximumFractionDigits: 2,
                            }
                        )}

                    </div>


                    {/* DESCRIPTION */}

                    {product.description && (
                        <div className="product-description">

                            <h3>
                                Product Description
                            </h3>

                            <p>
                                {product.description}
                            </p>

                        </div>
                    )}


                    {/* QUANTITY */}

                    <div className="quantity-section">

                        <span>
                            Quantity
                        </span>

                        <div className="quantity-control">

                            <button
                                type="button"
                                onClick={
                                    decreaseQuantity
                                }
                            >
                                −
                            </button>

                            <strong>
                                {quantity}
                            </strong>

                            <button
                                type="button"
                                onClick={
                                    increaseQuantity
                                }
                            >
                                +
                            </button>

                        </div>

                    </div>


                    {/* TOTAL */}

                    <div className="selected-total">

                        <span>
                            Total
                        </span>

                        <strong>
                            Rs.{" "}
                            {totalPrice.toLocaleString(
                                "en-PK",
                                {
                                    minimumFractionDigits: 2,
                                    maximumFractionDigits: 2,
                                }
                            )}
                        </strong>

                    </div>


                    {/* ==================================
                        ACTION BUTTONS
                    ================================== */}

                    <div className="product-action-buttons">

                        {/* ADD TO CART */}

                        <button
                            type="button"
                            className="add-cart-detail-btn"
                            onClick={addToCart}
                            disabled={addingCart}
                        >
                            {addingCart
                                ? "Adding..."
                                : "🛒 Add to Cart"}
                        </button>


                        {/* WISHLIST */}

                        <button
                            type="button"
                            className="wishlist-detail-btn"
                            onClick={
                                addToWishlist
                            }
                            disabled={
                                addingWishlist
                            }
                        >
                            {addingWishlist
                                ? "Adding..."
                                : "❤️ Wishlist"}
                        </button>


                        {/* PLACE ORDER */}

                        <button
                            type="button"
                            className="place-order-detail-btn"
                            onClick={
                                placeOrder
                            }
                        >
                            ⚡ Place Order
                        </button>


                        {/* CONTINUE SHOPPING */}

                        <button
                            type="button"
                            className="continue-shopping-detail-btn"
                            onClick={() =>
                                navigate(
                                    "/products"
                                )
                            }
                        >
                            ← Continue Shopping
                        </button>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default ProductDetails;