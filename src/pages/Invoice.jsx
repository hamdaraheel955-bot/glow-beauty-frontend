import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import "./Invoice.css";

function Invoice() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [order, setOrder] = useState(null);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadInvoice();
    }, [id]);

    const loadInvoice = async () => {

        try {

            const token = localStorage.getItem("token");

            if (!token) {
                navigate("/login");
                return;
            }

            let orderData = null;

            // ==========================================
            // TRY SINGLE ORDER
            // ==========================================

            try {

                const response = await API.get(
                    `/api/orders/${id}`
                );

                const data = response.data;

                orderData =
                    data?.order ||
                    data?.data ||
                    data;

            } catch (error) {

                console.log(
                    "Single order endpoint unavailable, using orders list."
                );

            }

            // ==========================================
            // FALLBACK - ALL ORDERS
            // ==========================================

            if (!orderData || !orderData.id) {

                const response =
                    await API.get("/api/orders");

                const data = response.data;

                const orders =
                    data?.orders ||
                    data?.data ||
                    [];

                orderData = orders.find(
                    (item) =>
                        String(item.id) === String(id) ||
                        String(item.order_id) === String(id)
                );
            }

            if (!orderData) {

                setOrder(null);
                return;

            }

            setOrder(orderData);

            // ==========================================
            // ITEMS
            // ==========================================

            const orderItems =
                orderData.items ||
                orderData.order_items ||
                orderData.products ||
                [];

            setItems(
                Array.isArray(orderItems)
                    ? orderItems
                    : []
            );

        } catch (error) {

            console.error(
                "INVOICE LOAD ERROR:",
                error
            );

            setOrder(null);

        } finally {

            setLoading(false);

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div className="invoice-loading">

                <div className="invoice-loader"></div>

                <h3>
                    Preparing your invoice...
                </h3>

                <p>
                    Please wait a moment 💖
                </p>

            </div>

        );

    }


    // ==========================================
    // NOT FOUND
    // ==========================================

    if (!order) {

        return (

            <div className="invoice-error">

                <div className="invoice-error-icon">
                    📄
                </div>

                <h2>
                    Invoice Not Found
                </h2>

                <p>
                    We couldn't find the invoice for this order.
                </p>

                <button
                    onClick={() => navigate("/orders")}
                >
                    ← Back to My Orders
                </button>

            </div>

        );

    }


    // ==========================================
    // ORDER DATA
    // ==========================================

    const orderId =
        order.id ||
        order.order_id ||
        id;

    const customerName =
        order.full_name ||
        order.customer_name ||
        order.name ||
        "Customer";

    const email =
        order.email ||
        order.customer_email ||
        "";

    const phone =
        order.phone ||
        "";

    const address =
        order.address ||
        "";

    const payment =
        order.payment_method ||
        "Cash on Delivery";

    const status =
        order.status ||
        "Pending";

    const orderDate =
        order.created_at ||
        order.order_date ||
        order.date;

    const subtotal = Number(
        order.subtotal ||
        order.total_before_discount ||
        order.sub_total ||
        order.total_amount ||
        order.total ||
        0
    );

    const discountPercent =
        Number(order.discount || 0);

    const discountAmount =
        order.discount_amount !== undefined
            ? Number(order.discount_amount)
            : discountPercent > 0
                ? (subtotal * discountPercent) / 100
                : 0;

    const finalTotal = Number(
        order.total_amount ||
        order.final_total ||
        order.total ||
        (subtotal - discountAmount)
    );


    // ==========================================
    // DATE
    // ==========================================

    let formattedDate = "N/A";

    if (orderDate) {

        const date = new Date(orderDate);

        if (!isNaN(date.getTime())) {

            formattedDate =
                date.toLocaleDateString(
                    "en-GB",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );

        }

    }


    // ==========================================
    // PRINT
    // ==========================================

    const printInvoice = () => {
        window.print();
    };


    // ==========================================
    // PRODUCT PRICE
    // ==========================================

    const getProductName = (item) => {

        return (
            item.product_name ||
            item.name ||
            item.product?.name ||
            "Beauty Product"
        );

    };


    const getQuantity = (item) => {

        return Number(
            item.quantity ||
            1
        );

    };


    const getPrice = (item) => {

        return Number(
            item.price ||
            item.product_price ||
            item.product?.price ||
            0
        );

    };


    return (

        <div className="invoice-page">

            {/* =================================================
                TOP ACTION BAR
            ================================================= */}

            <div className="invoice-topbar">

                <button
                    className="invoice-back"
                    onClick={() => navigate("/orders")}
                >
                    ← My Orders
                </button>

                <button
                    className="invoice-print"
                    onClick={printInvoice}
                >
                    🖨 Print Invoice
                </button>

            </div>


            {/* =================================================
                MAIN INVOICE
            ================================================= */}

            <div className="invoice-card">

                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="invoice-main-header">

                    <div className="brand-section">

                        <div className="brand-icon">
                            ✨
                        </div>

                        <div>

                            <h1>
                                Glow Beauty
                            </h1>

                            <p>
                                Beauty that makes you glow
                            </p>

                        </div>

                    </div>


                    <div className="invoice-heading">

                        <span>
                            INVOICE
                        </span>

                        <h2>
                            #{orderId}
                        </h2>

                        <p>
                            {formattedDate}
                        </p>

                    </div>

                </div>


                {/* =================================================
                    PINK LINE
                ================================================= */}

                <div className="invoice-pink-line"></div>


                {/* =================================================
                    BILL TO + ORDER DETAILS
                ================================================= */}

                <div className="invoice-details-grid">

                    <div className="invoice-detail-card">

                        <span className="detail-label">
                            BILL TO
                        </span>

                        <h3>
                            {customerName}
                        </h3>

                        {email && (
                            <p>
                                ✉ {email}
                            </p>
                        )}

                        {phone && (
                            <p>
                                ☎ {phone}
                            </p>
                        )}

                        {address && (
                            <p>
                                📍 {address}
                            </p>
                        )}

                    </div>


                    <div className="invoice-detail-card order-detail">

                        <span className="detail-label">
                            ORDER DETAILS
                        </span>

                        <div className="detail-row">

                            <span>
                                Order Number
                            </span>

                            <strong>
                                #{orderId}
                            </strong>

                        </div>

                        <div className="detail-row">

                            <span>
                                Payment
                            </span>

                            <strong>
                                {payment}
                            </strong>

                        </div>

                        <div className="detail-row">

                            <span>
                                Status
                            </span>

                            <strong
                                className={`status-badge ${String(
                                    status
                                ).toLowerCase()}`}
                            >
                                {status}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    PRODUCTS
                ================================================= */}

                <div className="invoice-products-section">

                    <div className="section-title">

                        <span>
                            🛍
                        </span>

                        <h3>
                            Order Summary
                        </h3>

                    </div>


                    {items.length > 0 ? (

                        <div className="invoice-table-wrapper">

                            <table className="invoice-table">

                                <thead>

                                    <tr>

                                        <th>
                                            PRODUCT
                                        </th>

                                        <th>
                                            PRICE
                                        </th>

                                        <th>
                                            QTY
                                        </th>

                                        <th>
                                            TOTAL
                                        </th>

                                    </tr>

                                </thead>

                                <tbody>

                                    {items.map(
                                        (item, index) => {

                                            const name =
                                                getProductName(item);

                                            const quantity =
                                                getQuantity(item);

                                            const price =
                                                getPrice(item);

                                            const itemTotal =
                                                price * quantity;

                                            return (

                                                <tr
                                                    key={
                                                        item.id ||
                                                        item.product_id ||
                                                        index
                                                    }
                                                >

                                                    <td>

                                                        <div className="invoice-product-name">

                                                            <div className="product-mini-icon">
                                                                💄
                                                            </div>

                                                            <div>

                                                                <strong>
                                                                    {name}
                                                                </strong>

                                                                {item.shade && (
                                                                    <small>
                                                                        Shade: {item.shade}
                                                                    </small>
                                                                )}

                                                            </div>

                                                        </div>

                                                    </td>

                                                    <td>
                                                        Rs.{" "}
                                                        {price.toLocaleString()}
                                                    </td>

                                                    <td>
                                                        {quantity}
                                                    </td>

                                                    <td>
                                                        <strong>
                                                            Rs.{" "}
                                                            {itemTotal.toLocaleString()}
                                                        </strong>
                                                    </td>

                                                </tr>

                                            );

                                        }
                                    )}

                                </tbody>

                            </table>

                        </div>

                    ) : (

                        <div className="invoice-no-products">

                            <div>
                                🛍️
                            </div>

                            <p>
                                Product details are not available for this order.
                            </p>

                        </div>

                    )}

                </div>


                {/* =================================================
                    TOTALS
                ================================================= */}

                <div className="invoice-bottom">

                    <div className="thank-you">

                        <div className="thank-icon">
                            💖
                        </div>

                        <div>

                            <h3>
                                Thank you for shopping with us!
                            </h3>

                            <p>
                                We hope you love your Glow Beauty products.
                            </p>

                        </div>

                    </div>


                    <div className="totals-box">

                        <div className="total-row">

                            <span>
                                Subtotal
                            </span>

                            <strong>
                                Rs.{" "}
                                {subtotal.toLocaleString()}
                            </strong>

                        </div>


                        {discountAmount > 0 && (

                            <div className="total-row discount-row">

                                <span>
                                    Discount
                                    {discountPercent > 0
                                        ? ` (${discountPercent}%)`
                                        : ""}
                                </span>

                                <strong>
                                    - Rs.{" "}
                                    {discountAmount.toLocaleString()}
                                </strong>

                            </div>

                        )}


                        <div className="total-divider"></div>


                        <div className="grand-total">

                            <span>
                                Grand Total
                            </span>

                            <strong>
                                Rs.{" "}
                                {finalTotal.toLocaleString()}
                            </strong>

                        </div>

                    </div>

                </div>


                {/* =================================================
                    FOOTER
                ================================================= */}

                <div className="invoice-footer">

                    <div className="footer-heart">
                        ♡
                    </div>

                    <p>
                        Thank you for choosing
                        <strong> Glow Beauty </strong>
                    </p>

                    <span>
                        Your beauty, our passion ✨
                    </span>

                </div>

            </div>

        </div>

    );

}

export default Invoice;