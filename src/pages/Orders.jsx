import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import "./Orders.css";

function Orders() {

    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [openOrder, setOpenOrder] = useState(null);
    const [cancellingId, setCancellingId] = useState(null);

    // =====================================================
    // LOAD ORDERS
    // =====================================================

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {

        try {

            setLoading(true);
            setError("");

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            const response = await API.get("/api/orders");

            console.log("ORDERS RESPONSE:", response.data);

            const data = response.data;

            const orderList =
                data?.orders ||
                data?.data?.orders ||
                data?.data ||
                data?.items ||
                [];

            setOrders(
                Array.isArray(orderList)
                    ? orderList
                    : []
            );

        } catch (err) {

            console.error(
                "ORDERS ERROR:",
                err.response?.data || err
            );

            if (
                err.response?.status === 401 ||
                err.response?.status === 403
            ) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            setError(
                err.response?.data?.message ||
                "Failed to load orders"
            );

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // STATUS CLASS
    // =====================================================

    const getStatusClass = (status) => {

        const value = String(
            status || "Pending"
        ).toLowerCase();

        if (value.includes("deliver")) {
            return "status-delivered";
        }

        if (value.includes("cancel")) {
            return "status-cancelled";
        }

        if (value.includes("process")) {
            return "status-processing";
        }

        if (value.includes("ship")) {
            return "status-shipped";
        }

        if (value.includes("confirm")) {
            return "status-confirmed";
        }

        return "status-pending";
    };


    // =====================================================
    // DATE + TIME
    // =====================================================

    const formatDateTime = (date) => {

        if (!date) {
            return {
                date: "N/A",
                time: ""
            };
        }

        const parsedDate = new Date(date);

        if (isNaN(parsedDate.getTime())) {
            return {
                date: "N/A",
                time: ""
            };
        }

        return {
            date: parsedDate.toLocaleDateString(
                "en-GB",
                {
                    day: "2-digit",
                    month: "short",
                    year: "numeric"
                }
            ),

            time: parsedDate.toLocaleTimeString(
                "en-PK",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true
                }
            )
        };

    };


    // =====================================================
    // PRICE
    // =====================================================

    const formatPrice = (price) => {

        const value = Number(price || 0);

        return `Rs. ${value.toLocaleString(
            "en-PK",
            {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2
            }
        )}`;

    };


    // =====================================================
    // VIEW ORDER
    // =====================================================

    const toggleOrder = (orderId) => {

        if (openOrder === orderId) {
            setOpenOrder(null);
        } else {
            setOpenOrder(orderId);
        }

    };


    // =====================================================
    // CAN CANCEL?
    // =====================================================

    const canCancelOrder = (status) => {

        const value = String(
            status || ""
        ).toLowerCase();

        return (
            value !== "cancelled" &&
            value !== "delivered"
        );

    };


    // =====================================================
    // CANCEL ORDER
    // =====================================================

    const handleCancelOrder = async (orderId) => {

        if (!orderId) {
            return;
        }

        const confirmed = window.confirm(
            "Are you sure you want to cancel this order?"
        );

        if (!confirmed) {
            return;
        }

        try {

            setCancellingId(orderId);
            setError("");

            const response = await API.put(
                `/api/orders/${orderId}/cancel`
            );

            console.log(
                "CANCEL RESPONSE:",
                response.data
            );

            if (response.data?.success) {

                // Update current order immediately
                setOrders((previousOrders) =>
                    previousOrders.map((order) => {

                        const id =
                            order.id ||
                            order.order_id;

                        if (Number(id) === Number(orderId)) {

                            return {
                                ...order,
                                status: "Cancelled"
                            };

                        }

                        return order;

                    })
                );

                alert(
                    "Order cancelled successfully 💗"
                );

            } else {

                alert(
                    response.data?.message ||
                    "Unable to cancel order"
                );

            }

        } catch (err) {

            console.error(
                "CANCEL ORDER ERROR:",
                err.response?.data || err
            );

            if (
                err.response?.status === 401 ||
                err.response?.status === 403
            ) {

                localStorage.removeItem("token");
                navigate("/login");
                return;

            }

            alert(
                err.response?.data?.message ||
                "Failed to cancel order"
            );

        } finally {

            setCancellingId(null);

        }

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (
            <div className="orders-loading">

                <div className="orders-spinner"></div>

                <h3>
                    Loading your orders...
                </h3>

                <p>
                    Please wait a moment 💖
                </p>

            </div>
        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="orders-page">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="orders-header">

                <div className="orders-title-icon">
                    📦
                </div>

                <div>

                    <h1>
                        My Orders
                    </h1>

                    <p>
                        Track and manage your Glow Beauty orders ✨
                    </p>

                </div>

            </div>


            {/* =================================================
                ERROR
            ================================================= */}

            {error && (

                <div className="orders-error">

                    <span>⚠️</span>

                    <p>
                        {error}
                    </p>

                    <button onClick={loadOrders}>
                        Try Again
                    </button>

                </div>

            )}


            {/* =================================================
                EMPTY
            ================================================= */}

            {!error && orders.length === 0 && (

                <div className="orders-empty">

                    <div className="orders-empty-icon">
                        📦
                    </div>

                    <h2>
                        No Orders Yet
                    </h2>

                    <p>
                        You haven't placed any orders yet.
                        Start shopping and discover your
                        favorite beauty products 💖
                    </p>

                    <Link
                        to="/products"
                        className="shop-orders-btn"
                    >
                        💄 Start Shopping
                    </Link>

                </div>

            )}


            {/* =================================================
                ORDER LIST
            ================================================= */}

            {orders.length > 0 && (

                <div className="orders-container">

                    <div className="orders-list-heading">

                        <div>

                            <h2>
                                Your Orders
                            </h2>

                            <span>
                                {orders.length}{" "}
                                {orders.length === 1
                                    ? "Order"
                                    : "Orders"}
                            </span>

                        </div>

                        <Link
                            to="/products"
                            className="continue-shopping-btn"
                        >
                            💄 Continue Shopping
                        </Link>

                    </div>


                    <div className="orders-list">

                        {orders.map((order, index) => {

                            const orderId =
                                order.id ||
                                order.order_id ||
                                index + 1;

                            const status =
                                order.status ||
                                "Pending";

                            const total =
                                order.total_amount ??
                                order.total ??
                                order.grand_total ??
                                0;

                            const date =
                                order.order_date ||
                                order.created_at ||
                                order.date;

                            const dateTime =
                                formatDateTime(date);

                            const isOpen =
                                Number(openOrder) ===
                                Number(orderId);

                            return (

                                <div
                                    className={`order-wrapper ${
                                        isOpen
                                            ? "order-open"
                                            : ""
                                    }`}
                                    key={orderId}
                                >

                                    {/* =================================================
                                        ONE LINE ORDER
                                    ================================================= */}

                                    <div className="order-row">

                                        {/* ORDER NUMBER */}

                                        <div className="order-number-box">

                                            <span>
                                                Order
                                            </span>

                                            <strong>
                                                #{orderId}
                                            </strong>

                                        </div>


                                        {/* DATE */}

                                        <div className="order-time-box">

                                            <span>
                                                Order Date
                                            </span>

                                            <strong>
                                                {dateTime.date}
                                            </strong>

                                            <small>
                                                🕐 {dateTime.time}
                                            </small>

                                        </div>


                                        {/* STATUS */}

                                        <div
                                            className={`order-status ${getStatusClass(
                                                status
                                            )}`}
                                        >
                                            {status}
                                        </div>


                                        {/* TOTAL */}

                                        <div className="order-line-total">

                                            <span>
                                                Total
                                            </span>

                                            <strong>
                                                {formatPrice(total)}
                                            </strong>

                                        </div>


                                        {/* VIEW BUTTON */}

                                        <button
                                            type="button"
                                            className="view-order-btn"
                                            onClick={() =>
                                                toggleOrder(
                                                    orderId
                                                )
                                            }
                                        >
                                            {isOpen
                                                ? "Hide Order"
                                                : "View Order"}
                                            <span>
                                                {isOpen
                                                    ? "⌃"
                                                    : "⌄"}
                                            </span>
                                        </button>

                                    </div>


                                    {/* =================================================
                                        FULL ORDER DETAILS
                                    ================================================= */}

                                    {isOpen && (

                                        <div className="order-detail-panel">

                                            <div className="detail-panel-header">

                                                <div>

                                                    <span>
                                                        Order Details
                                                    </span>

                                                    <h3>
                                                        Order #{orderId}
                                                    </h3>

                                                </div>

                                                <div
                                                    className={`order-status ${getStatusClass(
                                                        status
                                                    )}`}
                                                >
                                                    {status}
                                                </div>

                                            </div>


                                            {/* CUSTOMER */}

                                            <div className="detail-section">

                                                <h4>
                                                    👤 Customer Information
                                                </h4>

                                                <div className="detail-grid">

                                                    <div>
                                                        <span>
                                                            Name
                                                        </span>

                                                        <strong>
                                                            {
                                                                order.full_name ||
                                                                order.name ||
                                                                order.customer_name ||
                                                                "Customer"
                                                            }
                                                        </strong>
                                                    </div>

                                                    <div>
                                                        <span>
                                                            Phone
                                                        </span>

                                                        <strong>
                                                            {
                                                                order.phone ||
                                                                "N/A"
                                                            }
                                                        </strong>
                                                    </div>

                                                    <div className="address-detail">
                                                        <span>
                                                            Delivery Address
                                                        </span>

                                                        <strong>
                                                            {
                                                                order.address ||
                                                                "N/A"
                                                            }
                                                        </strong>
                                                    </div>

                                                </div>

                                            </div>


                                            {/* PAYMENT */}

                                            <div className="detail-section">

                                                <h4>
                                                    💳 Order Information
                                                </h4>

                                                <div className="detail-grid">

                                                    <div>
                                                        <span>
                                                            Payment
                                                        </span>

                                                        <strong>
                                                            {
                                                                order.payment_method ||
                                                                "Cash on Delivery"
                                                            }
                                                        </strong>
                                                    </div>

                                                    <div>
                                                        <span>
                                                            Order Date
                                                        </span>

                                                        <strong>
                                                            {dateTime.date}
                                                            {" "}
                                                            {dateTime.time}
                                                        </strong>
                                                    </div>

                                                    <div>
                                                        <span>
                                                            Total
                                                        </span>

                                                        <strong className="pink-total">
                                                            {formatPrice(total)}
                                                        </strong>
                                                    </div>

                                                </div>

                                            </div>


                                            {/* ITEMS */}

                                            <div className="detail-section">

                                                <h4>
                                                    🛍️ Ordered Items
                                                </h4>

                                                {Array.isArray(order.items) &&
                                                order.items.length > 0 ? (

                                                    <div className="order-items">

                                                        {order.items.map(
                                                            (item, itemIndex) => {

                                                                const itemPrice =
                                                                    Number(
                                                                        item.price ||
                                                                        0
                                                                    );

                                                                const quantity =
                                                                    Number(
                                                                        item.quantity ||
                                                                        1
                                                                    );

                                                                return (

                                                                    <div
                                                                        className="order-item"
                                                                        key={
                                                                            item.id ||
                                                                            itemIndex
                                                                        }
                                                                    >

                                                                        <div className="item-info">

                                                                            <div className="item-image-placeholder">
                                                                                💄
                                                                            </div>

                                                                            <div>

                                                                                <strong>
                                                                                    {
                                                                                        item.name ||
                                                                                        "Beauty Product"
                                                                                    }
                                                                                </strong>

                                                                                {item.shade && (

                                                                                    <small>
                                                                                        Shade:{" "}
                                                                                        {item.shade}
                                                                                    </small>

                                                                                )}

                                                                                <small>
                                                                                    Quantity:{" "}
                                                                                    {quantity}
                                                                                </small>

                                                                            </div>

                                                                        </div>


                                                                        <div className="item-price">

                                                                            {formatPrice(
                                                                                itemPrice *
                                                                                quantity
                                                                            )}

                                                                        </div>

                                                                    </div>

                                                                );

                                                            }
                                                        )}

                                                    </div>

                                                ) : (

                                                    <div className="no-items">
                                                        No item details available.
                                                    </div>

                                                )}

                                            </div>


                                            {/* TOTAL */}

                                            <div className="detail-final-total">

                                                <span>
                                                    Grand Total
                                                </span>

                                                <strong>
                                                    {formatPrice(total)}
                                                </strong>

                                            </div>


                                            {/* ACTIONS */}

                                            <div className="detail-actions">

                                                <Link
                                                    to={`/invoice/${orderId}`}
                                                    className="invoice-btn"
                                                >
                                                    🧾 View Invoice
                                                </Link>


                                                {canCancelOrder(status) && (

                                                    <button
                                                        type="button"
                                                        className="cancel-order-btn"
                                                        disabled={
                                                            cancellingId ===
                                                            orderId
                                                        }
                                                        onClick={() =>
                                                            handleCancelOrder(
                                                                orderId
                                                            )
                                                        }
                                                    >

                                                        {cancellingId ===
                                                        orderId
                                                            ? "Cancelling..."
                                                            : "❌ Cancel Order"}

                                                    </button>

                                                )}


                                                <Link
                                                    to="/products"
                                                    className="shop-again-btn"
                                                >
                                                    💄 Shop Again
                                                </Link>

                                            </div>

                                        </div>

                                    )}

                                </div>

                            );

                        })}

                    </div>

                </div>

            )}

        </div>

    );

}

export default Orders;