import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Wishlist.css";

function Wishlist({ sidebarOpen }) {

    const navigate = useNavigate();

    const [wishlist, setWishlist] = useState([]);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // LOAD WISHLIST
    // =====================================================

    useEffect(() => {
        fetchWishlist();
    }, []);

    const fetchWishlist = async () => {

        try {

            setLoading(true);

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            console.log("Fetching wishlist...");

            // IMPORTANT:
            // User ID URL mein nahi bhejna.
            // Backend JWT se user id leta hai.
            const response = await API.get(
                "/api/wishlist",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "WISHLIST RESPONSE:",
                response.data
            );

            const data = response.data;

            let wishlistData = [];

            // Backend response:
            // { success: true, wishlist: [...] }

            if (
                data &&
                Array.isArray(data.wishlist)
            ) {

                wishlistData = data.wishlist;

            }

            // In case backend returns array

            else if (Array.isArray(data)) {

                wishlistData = data;

            }

            // In case backend returns data

            else if (
                data &&
                Array.isArray(data.data)
            ) {

                wishlistData = data.data;

            }

            console.log(
                "FINAL WISHLIST:",
                wishlistData
            );

            setWishlist(wishlistData);

        }

        catch (error) {

            console.error(
                "WISHLIST ERROR:",
                error
            );

            console.error(
                "WISHLIST ERROR RESPONSE:",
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

            setWishlist([]);

        }

        finally {

            setLoading(false);

        }

    };

    // =====================================================
    // REMOVE FROM WISHLIST
    // =====================================================

    const removeFromWishlist = async (wishlistId) => {

        try {

            const token =
                localStorage.getItem("token");

            if (!token) {

                navigate("/login");

                return;

            }

            await API.delete(
                `/api/wishlist/${wishlistId}`,
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            // Remove immediately from UI

            setWishlist(
                previous =>
                    previous.filter(
                        item =>
                            Number(item.id) !==
                            Number(wishlistId)
                    )
            );

            alert(
                "❤️ Product removed from wishlist"
            );

        }

        catch (error) {

            console.error(
                "REMOVE WISHLIST ERROR:",
                error
            );

            alert(
                error.response?.data?.message ||
                "Failed to remove product"
            );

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

        let cleanImage =
            image.replace(/^\/+/, "");

        if (
            cleanImage.startsWith("uploads/")
        ) {

            return `http://localhost:3000/${cleanImage}`;

        }

        return `http://localhost:3000/uploads/${cleanImage}`;

    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div
                style={{
                    minHeight: "70vh",
                    display: "flex",
                    justifyContent: "center",
                    alignItems: "center",
                    background: "#fff5f8"
                }}
            >

                <h3
                    style={{
                        color: "#d63384"
                    }}
                >
                    ❤️ Loading Wishlist...
                </h3>

            </div>

        );

    }

    // =====================================================
    // EMPTY
    // =====================================================

    if (wishlist.length === 0) {

        return (

            <div
                className="container"
                style={{
                    minHeight: "70vh",
                    paddingTop: "60px"
                }}
            >

                <div
                    style={{
                        textAlign: "center",
                        background: "#fff5f8",
                        padding: "50px 20px",
                        borderRadius: "20px"
                    }}
                >

                    <div
                        style={{
                            fontSize: "60px",
                            marginBottom: "15px"
                        }}
                    >
                        ❤️
                    </div>

                    <h2
                        style={{
                            color: "#c2185b"
                        }}
                    >
                        Your Wishlist is Empty
                    </h2>

                    <p>
                        Add your favorite beauty
                        products to your wishlist.
                    </p>

                    <button
                        className="btn btn-danger mt-3"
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
    // WISHLIST PAGE
    // =====================================================

    return (

        <div
            className="container"
            style={{
                minHeight: "70vh",
                paddingTop: "40px",
                paddingBottom: "60px"
            }}
        >

            {/* TITLE */}

            <div
                style={{
                    textAlign: "center",
                    marginBottom: "35px"
                }}
            >

                <h1
                    style={{
                        color: "#c2185b",
                        fontWeight: "700"
                    }}
                >
                    ❤️ My Wishlist
                </h1>

                <p
                    style={{
                        color: "#777"
                    }}
                >
                    Your favorite beauty products
                </p>

            </div>


            {/* PRODUCTS */}

            <div
                className={`products-grid ${
                    sidebarOpen
                        ? "sidebar-open"
                        : ""
                }`}
            >

                {wishlist.map((item) => {

                    /*
                     * Depending on SQL JOIN,
                     * product data can have different names.
                     */

                    const productId =
                        item.product_id ||
                        item.productId ||
                        item.productID;

                    const productName =
                        item.name ||
                        item.product_name ||
                        "Beauty Product";

                    const price =
                        item.price ||
                        item.product_price ||
                        0;

                    const image =
                        item.image ||
                        item.product_image;

                    return (

                        <div
                            className="product-card"
                            key={item.id}
                        >

                            <div
                                className="card shadow h-100 border-0"
                            >

                                {/* IMAGE */}

                                <img
                                    src={getImageUrl(image)}
                                    alt={productName}
                                    className="card-img-top"
                                    style={{
                                        height: "230px",
                                        objectFit: "contain",
                                        background: "#fff5f8",
                                        padding: "15px"
                                    }}
                                    onError={(e) => {

                                        e.currentTarget.onerror =
                                            null;

                                        e.currentTarget.src =
                                            "/placeholder.jpg";

                                    }}
                                />


                                {/* BODY */}

                                <div
                                    className="card-body text-center"
                                >

                                    <h5
                                        className="fw-bold"
                                    >
                                        {productName}
                                    </h5>


                                    {item.category && (

                                        <p
                                            className="text-muted mb-1"
                                        >
                                            {item.category}
                                        </p>

                                    )}


                                    {item.shade && (

                                        <p
                                            className="text-muted mb-2"
                                        >
                                            Shade: {item.shade}
                                        </p>

                                    )}


                                    <h5
                                        style={{
                                            color: "#d63384",
                                            fontWeight: "700"
                                        }}
                                    >
                                        Rs.{" "}
                                        {Number(price).toLocaleString()}
                                    </h5>


                                    {/* VIEW */}

                                    <button
                                        className="btn btn-danger w-100 mt-2"
                                        onClick={() =>
                                            navigate(
                                                `/products/${productId}`
                                            )
                                        }
                                    >
                                        👁 View Product
                                    </button>


                                    {/* REMOVE */}

                                    <button
                                        className="btn btn-outline-danger w-100 mt-2"
                                        onClick={() =>
                                            removeFromWishlist(
                                                item.id
                                            )
                                        }
                                    >
                                        🗑 Remove
                                    </button>

                                </div>

                            </div>

                        </div>

                    );

                })}

            </div>

        </div>

    );

}

export default Wishlist;