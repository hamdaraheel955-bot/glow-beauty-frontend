import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import API from "../services/api";
import "./AdminDashboard.css";

function AdminDashboard() {

    const [stats, setStats] = useState({
        products: 0,
        users: 0,
        orders: 0,
        sales: 0,
        coupons: 0
    });

    const [loading, setLoading] = useState(true);

    // ==========================================
    // FETCH DASHBOARD STATS
    // ==========================================

    useEffect(() => {
        fetchStats();
    }, []);

    const fetchStats = async () => {

        try {

            setLoading(true);

            const token =
                localStorage.getItem("token");

            if (!token) {
                console.log("No token found");
                return;
            }

            const response = await API.get(
                "/api/admin/dashboard",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );

            console.log(
                "ADMIN DASHBOARD RESPONSE:",
                response.data
            );

            if (response.data?.success) {

                setStats({

                    products:
                        Number(
                            response.data.products || 0
                        ),

                    users:
                        Number(
                            response.data.users || 0
                        ),

                    orders:
                        Number(
                            response.data.orders || 0
                        ),

                    sales:
                        Number(
                            response.data.sales || 0
                        ),

                    coupons:
                        Number(
                            response.data.coupons || 0
                        )

                });

            }

        }

        catch (error) {

            console.error(
                "ADMIN DASHBOARD ERROR:",
                error.response?.data ||
                error.message ||
                error
            );

        }

        finally {

            setLoading(false);

        }

    };

    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div
            className="container mt-5 mb-5"
            style={{
                maxWidth: "1100px"
            }}
        >

            {/* =====================================
                TITLE
            ====================================== */}

            <div className="text-center mb-5">

                <h2 className="text-danger fw-bold">

                    📊 Admin Dashboard

                </h2>

                <p className="text-muted">

                    Welcome to Glow Beauty Admin Panel

                </p>

            </div>


            {/* =====================================
                STATS
            ====================================== */}

            <div className="row justify-content-center">


                {/* PRODUCTS */}

                <div className="col-6 col-md-3 mb-4">

                    <Link
                        to="/admin/products"
                        className="text-decoration-none text-dark"
                    >

                        <div className="card shadow-sm border-0 text-center h-100">

                            <div className="card-body p-4">

                                <div
                                    style={{
                                        fontSize: "42px"
                                    }}
                                >
                                    💄
                                </div>

                                <h3 className="fw-bold text-danger mt-2">

                                    {loading
                                        ? "..."
                                        : stats.products}

                                </h3>

                                <p className="mb-0 fw-semibold">

                                    Products

                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* USERS */}

                <div className="col-6 col-md-3 mb-4">

                    <Link
                        to="/admin/users"
                        className="text-decoration-none text-dark"
                    >

                        <div className="card shadow-sm border-0 text-center h-100">

                            <div className="card-body p-4">

                                <div
                                    style={{
                                        fontSize: "42px"
                                    }}
                                >
                                    👥
                                </div>

                                <h3 className="fw-bold text-danger mt-2">

                                    {loading
                                        ? "..."
                                        : stats.users}

                                </h3>

                                <p className="mb-0 fw-semibold">

                                    Users

                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* ORDERS */}

                <div className="col-6 col-md-3 mb-4">

                    <Link
                        to="/admin/orders"
                        className="text-decoration-none text-dark"
                    >

                        <div className="card shadow-sm border-0 text-center h-100">

                            <div className="card-body p-4">

                                <div
                                    style={{
                                        fontSize: "42px"
                                    }}
                                >
                                    📦
                                </div>

                                <h3 className="fw-bold text-danger mt-2">

                                    {loading
                                        ? "..."
                                        : stats.orders}

                                </h3>

                                <p className="mb-0 fw-semibold">

                                    Orders

                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* SALES */}

                <div className="col-6 col-md-3 mb-4">

                    <Link
                        to="/admin/sales"
                        className="text-decoration-none text-dark"
                    >

                        <div className="card shadow-sm border-0 text-center h-100">

                            <div className="card-body p-4">

                                <div
                                    style={{
                                        fontSize: "42px"
                                    }}
                                >
                                    💰
                                </div>

                                <h3 className="fw-bold text-danger mt-2">

                                    {loading
                                        ? "..."
                                        : `Rs. ${Number(
                                            stats.sales
                                        ).toFixed(2)}`}

                                </h3>

                                <p className="mb-0 fw-semibold">

                                    Sales

                                </p>

                            </div>

                        </div>

                    </Link>

                </div>


                {/* COUPONS */}

                <div className="col-6 col-md-3 mb-4">

                    <Link
                        to="/admin/coupons"
                        className="text-decoration-none text-dark"
                    >

                        <div className="card shadow-sm border-0 text-center h-100">

                            <div className="card-body p-4">

                                <div
                                    style={{
                                        fontSize: "42px"
                                    }}
                                >
                                    🎟️
                                </div>

                                <h3 className="fw-bold text-danger mt-2">

                                    {loading
                                        ? "..."
                                        : stats.coupons}

                                </h3>

                                <p className="mb-0 fw-semibold">

                                    Coupons

                                </p>

                            </div>

                        </div>

                    </Link>

                </div>

            </div>


            {/* =====================================
                REFRESH
            ====================================== */}

            <div className="text-center mt-3">

                <button
                    type="button"
                    className="btn btn-outline-danger"
                    onClick={fetchStats}
                    disabled={loading}
                >

                    {loading
                        ? "Loading..."
                        : "🔄 Refresh Dashboard"}

                </button>

            </div>

        </div>

    );
}

export default AdminDashboard;