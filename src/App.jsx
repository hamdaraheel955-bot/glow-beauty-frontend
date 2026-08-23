import { BrowserRouter, Routes, Route } from "react-router-dom";

// =========================================================
// COMMON COMPONENTS
// =========================================================

import Header from "./components/Header";
import Footer from "./components/Footer";

// =========================================================
// USER PAGES
// =========================================================

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Cart from "./pages/Cart";
import Checkout from "./pages/Checkout";
import Orders from "./pages/Orders";
import Wishlist from "./pages/Wishlist";
import Profile from "./pages/Profile";
import RecentlyViewed from "./pages/RecentlyViewed";
import BeautyAssistant from "./pages/BeautyAssistant";
import Coupons from "./pages/Coupons";
import Invoice from "./pages/Invoice";

// =========================================================
// ADMIN PAGES
// =========================================================

import AdminDashboard from "./pages/AdminDashboard";
import AdminProducts from "./pages/AdminProducts";
import AdminOrders from "./pages/AdminOrders";
import AdminUsers from "./pages/AdminUsers";
import AdminSales from "./pages/AdminSales";
import AdminCoupons from "./pages/AdminCoupons";


// =========================================================
// APP
// =========================================================

function App() {

    return (

        <BrowserRouter>

            {/* =================================================
                HEADER
            ================================================= */}

            <Header />


            {/* =================================================
                ALL ROUTES
            ================================================= */}

            <Routes>

                {/* =================================================
                    HOME
                ================================================= */}

                <Route
                    path="/"
                    element={<Home />}
                />


                {/* =================================================
                    AUTHENTICATION
                ================================================= */}

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />


                {/* =================================================
                    PRODUCTS
                ================================================= */}

                <Route
                    path="/products"
                    element={<Products />}
                />

                <Route
                    path="/products/:id"
                    element={<ProductDetails />}
                />


                {/* =================================================
                    CART
                ================================================= */}

                <Route
                    path="/cart"
                    element={<Cart />}
                />


                {/* =================================================
                    CHECKOUT
                ================================================= */}

                <Route
                    path="/checkout"
                    element={<Checkout />}
                />


                {/* =================================================
                    ORDERS
                ================================================= */}

                <Route
                    path="/orders"
                    element={<Orders />}
                />

                {/* =================================================
                    INVOICE
                    View Invoice
                    /invoice/1
                ================================================= */}

                <Route
                    path="/invoice/:id"
                    element={<Invoice />}
                />

                {/* Optional alternate invoice URL */}
                <Route
                    path="/orders/:id/invoice"
                    element={<Invoice />}
                />


                {/* =================================================
                    WISHLIST
                ================================================= */}

                <Route
                    path="/wishlist"
                    element={<Wishlist />}
                />


                {/* =================================================
                    PROFILE
                ================================================= */}

                <Route
                    path="/profile"
                    element={<Profile />}
                />


                {/* =================================================
                    COUPONS
                ================================================= */}

                <Route
                    path="/coupons"
                    element={<Coupons />}
                />


                {/* =================================================
                    RECENTLY VIEWED
                ================================================= */}

                <Route
                    path="/recently-viewed"
                    element={<RecentlyViewed />}
                />


                {/* =================================================
                    BEAUTY ASSISTANT
                ================================================= */}

                <Route
                    path="/beauty-assistant"
                    element={<BeautyAssistant />}
                />


                {/* =================================================
                    ADMIN DASHBOARD
                ================================================= */}

                <Route
                    path="/admin"
                    element={<AdminDashboard />}
                />

                <Route
                    path="/admin/dashboard"
                    element={<AdminDashboard />}
                />


                {/* =================================================
                    ADMIN PRODUCTS
                ================================================= */}

                <Route
                    path="/admin/products"
                    element={<AdminProducts />}
                />


                {/* =================================================
                    ADMIN ORDERS
                ================================================= */}

                <Route
                    path="/admin/orders"
                    element={<AdminOrders />}
                />


                {/* =================================================
                    ADMIN USERS
                ================================================= */}

                <Route
                    path="/admin/users"
                    element={<AdminUsers />}
                />


                {/* =================================================
                    ADMIN SALES
                ================================================= */}

                <Route
                    path="/admin/sales"
                    element={<AdminSales />}
                />


                {/* =================================================
                    ADMIN COUPONS
                ================================================= */}

                <Route
                    path="/admin/coupons"
                    element={<AdminCoupons />}
                />


                {/* =================================================
                    404 PAGE
                ================================================= */}

                <Route
                    path="*"
                    element={

                        <div
                            style={{
                                minHeight: "60vh",
                                display: "flex",
                                alignItems: "center",
                                justifyContent: "center",
                                flexDirection: "column",
                                textAlign: "center",
                                padding: "40px",
                                background:
                                    "linear-gradient(135deg, #fff5fa, #ffffff)"
                            }}
                        >

                            <div
                                style={{
                                    fontSize: "70px",
                                    marginBottom: "10px"
                                }}
                            >
                                🌸
                            </div>

                            <h1
                                style={{
                                    color: "#c2185b",
                                    fontSize: "52px",
                                    margin: "0 0 8px"
                                }}
                            >
                                404
                            </h1>

                            <h2
                                style={{
                                    color: "#333",
                                    marginBottom: "10px"
                                }}
                            >
                                Page Not Found
                            </h2>

                            <p
                                style={{
                                    color: "#777",
                                    marginBottom: "25px"
                                }}
                            >
                                The page you are looking for does not exist.
                            </p>

                            <a
                                href="/"
                                style={{
                                    textDecoration: "none",
                                    background:
                                        "linear-gradient(135deg, #e91e63, #c2185b)",
                                    color: "#fff",
                                    padding: "12px 28px",
                                    borderRadius: "30px",
                                    fontWeight: "600",
                                    boxShadow:
                                        "0 8px 20px rgba(194,24,91,0.25)"
                                }}
                            >
                                ← Back to Home
                            </a>

                        </div>

                    }
                />

            </Routes>


            {/* =================================================
                FOOTER
            ================================================= */}

            <Footer />

        </BrowserRouter>

    );
}

export default App;