import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Cart.css";

function Cart() {

    const navigate = useNavigate();

    const [cart, setCart] = useState([]);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // FETCH CART
    // =====================================================

    useEffect(() => {
        fetchCart();
    }, []);

    const fetchCart = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            console.log("🛒 Fetching user cart...");

            // IMPORTANT:
            // User ID URL mein nahi bhejna.
            // Backend JWT se req.user.id leta hai.

            const response = await API.get(
                "/api/cart",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "🛒 CART RESPONSE:",
                response.data
            );

            const data = response.data;

            let cartData = [];

            // Backend raw array return kar raha hai

            if (Array.isArray(data)) {

                cartData = data;

            }

            // { cart: [] }

            else if (
                data &&
                Array.isArray(data.cart)
            ) {

                cartData = data.cart;

            }

            // { items: [] }

            else if (
                data &&
                Array.isArray(data.items)
            ) {

                cartData = data.items;

            }

            // { data: [] }

            else if (
                data &&
                Array.isArray(data.data)
            ) {

                cartData = data.data;

            }

            console.log(
                "🛒 FINAL CART:",
                cartData
            );

            setCart(cartData);

        }

        catch (error) {

            console.error(
                "❌ FETCH CART ERROR:",
                error
            );

            console.error(
                "❌ CART ERROR RESPONSE:",
                error.response?.data
            );

            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {

                localStorage.removeItem("token");

                navigate("/login");

                return;

            }

            setCart([]);

        }

        finally {

            setLoading(false);

        }

    };

    // =====================================================
    // IMAGE URL
    // =====================================================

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

        const cleanImage =
            image.replace(/^\/+/, "");

        if (
            cleanImage.startsWith("uploads/")
        ) {
            return `http://localhost:3000/${cleanImage}`;
        }

        return `http://localhost:3000/uploads/${cleanImage}`;

    };

    // =====================================================
    // UPDATE QUANTITY
    // =====================================================

    const updateQuantity = async (
        cartId,
        quantity
    ) => {

        if (quantity < 1) {
            return;
        }

        try {

            const token =
                localStorage.getItem("token");

            await API.put(
                `/api/cart/${cartId}`,
                {
                    quantity: quantity
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            fetchCart();

        }

        catch (error) {

            console.error(
                "UPDATE CART ERROR:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to update quantity"
            );

        }

    };

    // =====================================================
    // REMOVE ITEM
    // =====================================================

    const removeItem = async (cartId) => {

        try {

            const token =
                localStorage.getItem("token");

            await API.delete(
                `/api/cart/${cartId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            setCart(
                previousCart =>
                    previousCart.filter(
                        item =>
                            Number(item.id) !==
                            Number(cartId)
                    )
            );

        }

        catch (error) {

            console.error(
                "REMOVE CART ERROR:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Unable to remove product"
            );

        }

    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="cart-page">

                <div className="cart-container">

                    <h2>
                        🛒 Loading Cart...
                    </h2>

                </div>

            </div>

        );

    }

    // =====================================================
    // EMPTY CART
    // =====================================================

    if (cart.length === 0) {

        return (

            <div className="cart-page">

                <div
                    className="cart-container empty-cart"
                >

                    <div
                        style={{
                            fontSize: "60px",
                            marginBottom: "15px"
                        }}
                    >
                        🛒
                    </div>

                    <h1>
                        Your Cart is Empty
                    </h1>

                    <p>
                        You haven't added any products yet.
                    </p>

                    <button
                        onClick={() =>
                            navigate("/products")
                        }
                    >
                        💄 Continue Shopping
                    </button>

                </div>

            </div>

        );

    }

    // =====================================================
    // TOTAL
    // =====================================================

    const total = cart.reduce(
        (sum, item) => {

            const price =
                Number(
                    item.price ||
                    item.product_price ||
                    0
                );

            const quantity =
                Number(item.quantity || 1);

            return sum + price * quantity;

        },
        0
    );

    // =====================================================
    // CART PAGE
    // =====================================================

    return (

        <div className="cart-page">

            <div className="cart-container">

                {/* HEADER */}

                <div
                    style={{
                        textAlign: "center",
                        marginBottom: "35px"
                    }}
                >

                    <h1>
                        🛒 Shopping Cart
                    </h1>

                    <p>
                        Your selected beauty products
                    </p>

                </div>


                {/* ITEMS */}

                <div className="cart-items">

                    {cart.map((item) => {

                        const productId =
                            item.product_id ||
                            item.productId;

                        const productName =
                            item.name ||
                            item.product_name ||
                            "Beauty Product";

                        const price =
                            Number(
                                item.price ||
                                item.product_price ||
                                0
                            );

                        const quantity =
                            Number(
                                item.quantity || 1
                            );

                        const image =
                            item.image ||
                            item.product_image;

                        return (

                            <div
                                className="cart-item"
                                key={item.id}
                            >

                                {/* IMAGE */}

                                <div
                                    className="cart-item-image"
                                >

                                    <img
                                        src={getImageUrl(image)}
                                        alt={productName}
                                        onError={(e) => {

                                            e.currentTarget.onerror =
                                                null;

                                            e.currentTarget.src =
                                                "/placeholder.jpg";

                                        }}
                                    />

                                </div>


                                {/* DETAILS */}

                                <div
                                    className="cart-item-details"
                                >

                                    <h3>
                                        {productName}
                                    </h3>


                                    {item.category && (

                                        <p>
                                            {item.category}
                                        </p>

                                    )}


                                    {item.shade && (

                                        <p>
                                            Shade: {item.shade}
                                        </p>

                                    )}


                                    <p
                                        className="cart-price"
                                    >
                                        Rs.{" "}
                                        {price.toLocaleString()}
                                    </p>


                                    {/* QUANTITY */}

                                    <div
                                        className="cart-quantity"
                                    >

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    quantity - 1
                                                )
                                            }
                                        >
                                            −
                                        </button>


                                        <span>
                                            {quantity}
                                        </span>


                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateQuantity(
                                                    item.id,
                                                    quantity + 1
                                                )
                                            }
                                        >
                                            +
                                        </button>

                                    </div>


                                    {/* VIEW */}

                                    {productId && (

                                        <button
                                            type="button"
                                            className="btn btn-outline-danger mt-2"
                                            onClick={() =>
                                                navigate(
                                                    `/products/${productId}`
                                                )
                                            }
                                        >
                                            👁 View Product
                                        </button>

                                    )}


                                    {/* REMOVE */}

                                    <button
                                        type="button"
                                        className="remove-cart-btn"
                                        onClick={() =>
                                            removeItem(item.id)
                                        }
                                    >
                                        🗑 Remove
                                    </button>

                                </div>


                                {/* ITEM TOTAL */}

                                <div
                                    className="cart-item-total"
                                >

                                    Rs.{" "}
                                    {(
                                        price *
                                        quantity
                                    ).toLocaleString()}

                                </div>

                            </div>

                        );

                    })}

                </div>


                {/* SUMMARY */}

                <div className="cart-summary">

                    <h2>
                        Cart Total
                    </h2>

                    <h2>
                        Rs.{" "}
                        {total.toLocaleString()}
                    </h2>


                    <button
                        className="checkout-btn"
                        onClick={() =>
                            navigate(
                                "/checkout",
                                {
                                    state: {
                                        total: total
                                    }
                                }
                            )
                        }
                    >
                        Proceed to Checkout
                    </button>


                    <button
                        className="continue-shopping-btn"
                        onClick={() =>
                            navigate("/products")
                        }
                    >
                        ← Continue Shopping
                    </button>

                </div>

            </div>

        </div>

    );

}

export default Cart;