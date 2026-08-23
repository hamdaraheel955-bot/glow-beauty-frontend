import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Profile.css";

function Profile() {

    const navigate = useNavigate();

    const [user, setUser] = useState(null);

    const [form, setForm] = useState({
        full_name: "",
        phone: "",
        address: "",
    });

    const [cartCount, setCartCount] = useState(0);
    const [wishlistCount, setWishlistCount] = useState(0);
    const [orderCount, setOrderCount] = useState(0);

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    // ONLY FOR PERSONAL INFORMATION EDIT
    const [editing, setEditing] = useState(false);

    // =====================================================
    // LOAD EVERYTHING
    // =====================================================

    useEffect(() => {
        loadProfile();
    }, []);

    // =====================================================
    // LOAD PROFILE
    // =====================================================

    const loadProfile = async () => {

        const token = localStorage.getItem("token");

        if (!token) {
            navigate("/login");
            return;
        }

        try {

            setLoading(true);

            // =================================================
            // PROFILE
            // =================================================

            const profileResponse = await API.get(
                "/api/users/profile",
                {
                    headers: {
                        Authorization: `Bearer ${token}`,
                    },
                }
            );

            console.log(
                "PROFILE RESPONSE:",
                profileResponse.data
            );

            const profile =
                profileResponse.data?.user ||
                profileResponse.data?.data ||
                profileResponse.data;

            if (profile) {

                setUser(profile);

                setForm({
                    full_name:
                        profile.full_name ||
                        profile.name ||
                        "",

                    phone:
                        profile.phone || "",

                    address:
                        profile.address || "",
                });

                const oldUser = JSON.parse(
                    localStorage.getItem("user") || "{}"
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...oldUser,
                        ...profile,
                    })
                );
            }

            // =================================================
            // CART COUNT
            // =================================================

            try {

                const response = await API.get(
                    "/api/cart",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log(
                    "PROFILE CART RESPONSE:",
                    response.data
                );

                const data = response.data;

                const cart =
                    Array.isArray(data)
                        ? data
                        : data?.cart ||
                          data?.items ||
                          data?.data ||
                          [];

                setCartCount(
                    Array.isArray(cart)
                        ? cart.length
                        : 0
                );

            } catch (error) {

                console.error(
                    "PROFILE CART COUNT ERROR:",
                    error.response?.data ||
                    error.message
                );

                setCartCount(0);
            }

            // =================================================
            // WISHLIST COUNT
            // =================================================

            try {

                const response = await API.get(
                    "/api/wishlist",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log(
                    "PROFILE WISHLIST RESPONSE:",
                    response.data
                );

                const data = response.data;

                const wishlist =
                    Array.isArray(data)
                        ? data
                        : data?.wishlist ||
                          data?.items ||
                          data?.data ||
                          [];

                setWishlistCount(
                    Array.isArray(wishlist)
                        ? wishlist.length
                        : 0
                );

            } catch (error) {

                console.error(
                    "PROFILE WISHLIST COUNT ERROR:",
                    error.response?.data ||
                    error.message
                );

                setWishlistCount(0);
            }

            // =================================================
            // ORDERS COUNT
            // =================================================

            try {

                const response = await API.get(
                    "/api/orders",
                    {
                        headers: {
                            Authorization: `Bearer ${token}`,
                        },
                    }
                );

                console.log(
                    "PROFILE ORDERS RESPONSE:",
                    response.data
                );

                const data = response.data;

                const orders =
                    Array.isArray(data)
                        ? data
                        : data?.orders ||
                          data?.data ||
                          [];

                setOrderCount(
                    Array.isArray(orders)
                        ? orders.length
                        : 0
                );

            } catch (error) {

                console.error(
                    "PROFILE ORDERS COUNT ERROR:",
                    error.response?.data ||
                    error.message
                );

                setOrderCount(0);
            }

        } catch (error) {

            console.error(
                "PROFILE LOAD ERROR:",
                error.response?.data ||
                error.message
            );

            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {

                localStorage.removeItem("token");
                localStorage.removeItem("user");

                alert(
                    "Your session has expired. Please login again."
                );

                navigate("/login");
            }

        } finally {

            setLoading(false);

        }
    };

    // =====================================================
    // INPUT CHANGE
    // =====================================================

    const handleChange = (e) => {

        const {
            name,
            value
        } = e.target;

        setForm((previous) => ({
            ...previous,
            [name]: value,
        }));

    };

    // =====================================================
    // UPDATE PERSONAL INFORMATION
    // =====================================================

    const updateProfile = async (e) => {

        e.preventDefault();

        const token = localStorage.getItem("token");

        if (!token) {

            navigate("/login");

            return;
        }

        if (!form.full_name.trim()) {

            alert(
                "Please enter your full name."
            );

            return;
        }

        try {

            setSaving(true);

            console.log(
                "UPDATING PROFILE:",
                form
            );

            const response = await API.put(
                "/api/users/profile",
                {
                    full_name:
                        form.full_name.trim(),

                    phone:
                        form.phone.trim(),

                    address:
                        form.address.trim(),
                },
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`,

                        "Content-Type":
                            "application/json",
                    },
                }
            );

            console.log(
                "PROFILE UPDATE RESPONSE:",
                response.data
            );

            const updatedUser =
                response.data?.user ||
                response.data?.data;

            if (updatedUser) {

                setUser(updatedUser);

                setForm({
                    full_name:
                        updatedUser.full_name ||
                        updatedUser.name ||
                        "",

                    phone:
                        updatedUser.phone || "",

                    address:
                        updatedUser.address || "",
                });

                const oldUser = JSON.parse(
                    localStorage.getItem("user") || "{}"
                );

                localStorage.setItem(
                    "user",
                    JSON.stringify({
                        ...oldUser,
                        ...updatedUser,
                    })
                );
            }

            setEditing(false);

            alert(
                response.data?.message ||
                "Personal Information Updated Successfully 💖"
            );

        } catch (error) {

            console.error(
                "PROFILE UPDATE ERROR:",
                error
            );

            console.error(
                "PROFILE UPDATE RESPONSE:",
                error.response?.data
            );

            if (
                error.response?.status === 401 ||
                error.response?.status === 403
            ) {

                localStorage.removeItem("token");
                localStorage.removeItem("user");

                alert(
                    "Your session has expired. Please login again."
                );

                navigate("/login");

                return;
            }

            alert(
                error.response?.data?.message ||
                "Failed to update personal information"
            );

        } finally {

            setSaving(false);

        }
    };

    // =====================================================
    // CANCEL EDIT
    // =====================================================

    const cancelEdit = () => {

        setForm({
            full_name:
                user?.full_name ||
                user?.name ||
                "",

            phone:
                user?.phone || "",

            address:
                user?.address || "",
        });

        setEditing(false);
    };

    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="profile-loading">

                <div className="profile-spinner"></div>

                <p>
                    Loading your profile...
                </p>

            </div>
        );
    }

    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="profile-page">

            {/* =================================================
                HERO
            ================================================= */}

            <section className="profile-hero">

                <div className="profile-hero-content">

                    <div className="profile-avatar">
                        👤
                    </div>

                    <div>

                        <h1>
                            My Profile
                        </h1>

                        <p>
                            Welcome back to Glow Beauty 💖
                        </p>

                    </div>

                </div>

            </section>


            {/* =================================================
                PERSONAL INFORMATION
            ================================================= */}

            <section className="profile-info-section">

                <div className="profile-info-card">

                    {/* TITLE + SMALL EDIT */}

                    <div className="profile-title-row">

                        <h2>
                            👤 Personal Information
                        </h2>

                        {!editing && (

                            <button
                                type="button"
                                className="profile-edit-small"
                                onClick={() =>
                                    setEditing(true)
                                }
                            >
                                ✏️ Edit
                            </button>

                        )}

                    </div>


                    <form
                        onSubmit={updateProfile}
                        className="profile-form"
                    >

                        {/* FULL NAME */}

                        <div className="profile-form-group">

                            <label>
                                Full Name
                            </label>

                            <input
                                type="text"
                                name="full_name"
                                value={form.full_name}
                                onChange={handleChange}
                                placeholder="Enter your full name"
                                readOnly={!editing}
                                className={
                                    !editing
                                        ? "profile-readonly"
                                        : ""
                                }
                                required
                            />

                        </div>


                        {/* EMAIL */}

                        <div className="profile-form-group">

                            <label>
                                Email Address
                            </label>

                            <input
                                type="email"
                                value={
                                    user?.email || ""
                                }
                                readOnly
                                className="profile-readonly"
                            />

                            <small>
                                Email address cannot be changed.
                            </small>

                        </div>


                        {/* PHONE */}

                        <div className="profile-form-group">

                            <label>
                                Phone Number
                            </label>

                            <input
                                type="text"
                                name="phone"
                                value={form.phone}
                                onChange={handleChange}
                                placeholder="Enter your phone number"
                                readOnly={!editing}
                                className={
                                    !editing
                                        ? "profile-readonly"
                                        : ""
                                }
                            />

                        </div>


                        {/* ADDRESS */}

                        <div className="profile-form-group">

                            <label>
                                Address
                            </label>

                            <textarea
                                name="address"
                                value={form.address}
                                onChange={handleChange}
                                placeholder="Enter your complete address"
                                rows="4"
                                readOnly={!editing}
                                className={
                                    !editing
                                        ? "profile-readonly"
                                        : ""
                                }
                            />

                        </div>


                        {/* ACCOUNT TYPE */}

                        <div className="profile-form-group">

                            <label>
                                Account Type
                            </label>

                            <input
                                type="text"
                                value={
                                    user?.role === "admin"
                                        ? "Administrator"
                                        : "Customer"
                                }
                                readOnly
                                className="profile-readonly"
                            />

                        </div>


                        {/* EDIT BUTTONS */}

                        {editing && (

                            <div className="profile-edit-actions">

                                <button
                                    type="button"
                                    className="profile-cancel-btn"
                                    onClick={cancelEdit}
                                    disabled={saving}
                                >
                                    ✕ Cancel
                                </button>

                                <button
                                    type="submit"
                                    className="profile-save-btn"
                                    disabled={saving}
                                >
                                    {saving
                                        ? "Saving..."
                                        : "💾 Save Changes"
                                    }
                                </button>

                            </div>

                        )}

                    </form>

                </div>

            </section>


            {/* =================================================
                MY GLOW BEAUTY
            ================================================= */}

            <section className="profile-options-section">

                <h2>
                    💖 My Glow Beauty
                </h2>

                <div className="profile-options-grid">

                    {/* CART */}

                    <Link
                        to="/cart"
                        className="profile-option-card"
                    >

                        <div className="option-icon cart-icon">
                            🛒
                        </div>

                        <div className="option-content">

                            <h3>
                                My Cart
                            </h3>

                            <p>
                                View products you've added
                                to your cart.
                            </p>

                            <span className="option-count">
                                {cartCount} Items
                            </span>

                        </div>

                        <span className="option-arrow">
                            →
                        </span>

                    </Link>


                    {/* WISHLIST */}

                    <Link
                        to="/wishlist"
                        className="profile-option-card"
                    >

                        <div className="option-icon wishlist-icon">
                            ❤️
                        </div>

                        <div className="option-content">

                            <h3>
                                My Wishlist
                            </h3>

                            <p>
                                See your favorite beauty
                                products.
                            </p>

                            <span className="option-count">
                                {wishlistCount} Items
                            </span>

                        </div>

                        <span className="option-arrow">
                            →
                        </span>

                    </Link>


                    {/* ORDERS */}

                    <Link
                        to="/orders"
                        className="profile-option-card"
                    >

                        <div className="option-icon order-icon">
                            📦
                        </div>

                        <div className="option-content">

                            <h3>
                                My Orders
                            </h3>

                            <p>
                                Track and view your
                                previous orders.
                            </p>

                            <span className="option-count">
                                {orderCount} Orders
                            </span>

                        </div>

                        <span className="option-arrow">
                            →
                        </span>

                    </Link>

                </div>

            </section>


            {/* =================================================
                QUICK LINKS
            ================================================= */}

            <section className="profile-quick-section">

                <h2>
                    ✨ Explore More
                </h2>

                <div className="quick-links">

                    <Link to="/products">
                        💄 Shop Products
                    </Link>

                    <Link to="/recently-viewed">
                        🕘 Recently Viewed
                    </Link>

                    <Link to="/coupons">
                        🎟️ Available Coupons
                    </Link>

                    <Link to="/beauty-assistant">
                        ✨ Beauty Assistant
                    </Link>

                </div>

            </section>

        </div>
    );
}

export default Profile;