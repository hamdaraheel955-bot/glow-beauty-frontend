import { useState } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import API from "../services/api";

function Checkout() {
    const navigate = useNavigate();
    const location = useLocation();

    const [subtotal] = useState(
        Number(location.state?.total || 0)
    );

    const [coupon, setCoupon] = useState("");
    const [discount, setDiscount] = useState(0);

    const [couponLoading, setCouponLoading] =
        useState(false);

    const [placingOrder, setPlacingOrder] =
        useState(false);

    // Payment dropdown open/close
    const [showPaymentOptions, setShowPaymentOptions] =
        useState(false);

    const [formData, setFormData] = useState({
        full_name: "",
        phone: "",
        address: "",
        payment_method: "Cash on Delivery"
    });

    // ===============================
    // INPUT CHANGE
    // ===============================
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((previous) => ({
            ...previous,
            [name]: value
        }));
    };

    // ===============================
    // SELECT PAYMENT
    // ===============================
    const selectPayment = (method) => {
        setFormData((previous) => ({
            ...previous,
            payment_method: method
        }));

        // Option select hone ke baad close
        setShowPaymentOptions(false);
    };

    // ===============================
    // APPLY COUPON
    // ===============================
    const applyCoupon = async () => {
        if (!coupon.trim()) {
            alert("Please enter coupon code");
            return;
        }

        try {
            setCouponLoading(true);

            const token =
                localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            const response = await API.post(
                "/api/coupons/apply",
                {
                    code: coupon.trim()
                },
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "COUPON RESPONSE:",
                response.data
            );

            if (
                response.data?.success &&
                response.data?.coupon
            ) {
                const couponDiscount =
                    Number(
                        response.data.coupon.discount || 0
                    );

                setDiscount(couponDiscount);

                alert(
                    `Coupon Applied! ${couponDiscount}% Discount`
                );
            } else {
                setDiscount(0);

                alert(
                    response.data?.message ||
                    "Invalid Coupon"
                );
            }
        } catch (error) {
            console.error(
                "COUPON ERROR:",
                error.response?.data || error
            );

            setDiscount(0);

            alert(
                error.response?.data?.message ||
                "Failed to apply coupon"
            );
        } finally {
            setCouponLoading(false);
        }
    };

    // ===============================
    // TOTAL
    // ===============================
    const discountAmount =
        (subtotal * discount) / 100;

    const finalTotal =
        subtotal - discountAmount;

    // ===============================
    // PLACE ORDER
    // ===============================
    const placeOrder = async (e) => {
        e.preventDefault();

        if (placingOrder) {
            return;
        }

        if (!formData.full_name.trim()) {
            alert("Please enter your full name");
            return;
        }

        if (!formData.phone.trim()) {
            alert("Please enter your phone number");
            return;
        }

        if (!formData.address.trim()) {
            alert("Please enter your address");
            return;
        }

        if (!formData.payment_method) {
            alert("Please select payment method");
            return;
        }

        if (subtotal <= 0) {
            alert(
                "Your cart is empty. Please add a product first."
            );

            navigate("/products");
            return;
        }

        try {
            setPlacingOrder(true);

            const token =
                localStorage.getItem("token");

            if (!token) {
                alert("Please login first");
                navigate("/login");
                return;
            }

            const orderData = {
                full_name:
                    formData.full_name.trim(),

                phone:
                    formData.phone.trim(),

                address:
                    formData.address.trim(),

                payment_method:
                    formData.payment_method,

                coupon_code:
                    coupon.trim() || null,

                discount:
                    Number(discount),

                subtotal:
                    Number(subtotal),

                total_amount:
                    Number(finalTotal.toFixed(2))
            };

            console.log(
                "ORDER DATA:",
                orderData
            );

            const response = await API.post(
                "/api/orders",
                orderData,
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "ORDER RESPONSE:",
                response.data
            );

            if (response.data?.success) {
                alert(
                    "🎉 Order Successfully Placed!"
                );

                navigate("/orders");
                return;
            }

            alert(
                response.data?.message ||
                "Order could not be placed"
            );

        } catch (error) {
            console.error(
                "PLACE ORDER ERROR:",
                error.response?.data || error
            );

            alert(
                error.response?.data?.message ||
                error.response?.data?.error ||
                "Failed to place order"
            );
        } finally {
            setPlacingOrder(false);
        }
    };

    // ===============================
    // PAGE
    // ===============================
    return (
        <div
            className="container mt-5 mb-5"
            style={{
                maxWidth: "850px"
            }}
        >

            {/* ===============================
                HEADING
            =============================== */}

            <h2
                className="text-center mb-4"
                style={{
                    color: "#e91e63",
                    fontWeight: "bold"
                }}
            >
                🛍️ Checkout
            </h2>

            <form onSubmit={placeOrder}>

                {/* ===============================
                    CUSTOMER DETAILS
                =============================== */}

                <div
                    className="card shadow-sm border-0 p-4 mb-4"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <h4
                        className="mb-4"
                        style={{
                            color: "#e91e63"
                        }}
                    >
                        👤 Customer Details
                    </h4>

                    {/* FULL NAME */}

                    <div className="mb-3">

                        <label
                            className="form-label fw-bold"
                        >
                            Full Name
                        </label>

                        <input
                            type="text"
                            name="full_name"
                            className="form-control"
                            placeholder="Enter your full name"
                            value={
                                formData.full_name
                            }
                            onChange={
                                handleChange
                            }
                            required
                        />

                    </div>

                    {/* PHONE */}

                    <div className="mb-3">

                        <label
                            className="form-label fw-bold"
                        >
                            Phone Number
                        </label>

                        <input
                            type="tel"
                            name="phone"
                            className="form-control"
                            placeholder="03XXXXXXXXX"
                            value={
                                formData.phone
                            }
                            onChange={
                                handleChange
                            }
                            required
                        />

                    </div>

                    {/* ADDRESS */}

                    <div className="mb-2">

                        <label
                            className="form-label fw-bold"
                        >
                            Delivery Address
                        </label>

                        <textarea
                            name="address"
                            className="form-control"
                            rows="4"
                            placeholder="Enter your delivery address"
                            value={
                                formData.address
                            }
                            onChange={
                                handleChange
                            }
                            required
                        />

                    </div>

                </div>

                {/* ===============================
                    PAYMENT METHOD
                    CLOSED BY DEFAULT
                =============================== */}

                <div
                    className="card shadow-sm border-0 p-4 mb-4"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <h4
                        className="mb-3"
                        style={{
                            color: "#e91e63"
                        }}
                    >
                        💳 Payment Method
                    </h4>

                    {/* MAIN PAYMENT BUTTON */}

                    <div
                        onClick={() =>
                            setShowPaymentOptions(
                                !showPaymentOptions
                            )
                        }
                        style={{
                            border:
                                "1px solid #ddd",

                            borderRadius: "12px",

                            padding: "16px 18px",

                            cursor: "pointer",

                            backgroundColor:
                                "#fff",

                            display: "flex",

                            alignItems:
                                "center",

                            justifyContent:
                                "space-between",

                            transition:
                                "0.2s"
                        }}
                    >

                        <div
                            style={{
                                display: "flex",
                                alignItems: "center",
                                gap: "12px"
                            }}
                        >

                            <span
                                style={{
                                    fontSize:
                                        "25px"
                                }}
                            >
                                💳
                            </span>

                            <div>

                                <div
                                    style={{
                                        fontWeight:
                                            "bold",
                                        fontSize:
                                            "16px"
                                    }}
                                >
                                    Payment Method
                                </div>

                                <div
                                    style={{
                                        fontSize:
                                            "13px",
                                        color:
                                            "#777",
                                        marginTop:
                                            "3px"
                                    }}
                                >
                                    {
                                        formData.payment_method
                                    }
                                </div>

                            </div>

                        </div>

                        {/* ARROW */}

                        <span
                            style={{
                                fontSize:
                                    "20px",
                                color:
                                    "#e91e63",
                                transform:
                                    showPaymentOptions
                                        ? "rotate(180deg)"
                                        : "rotate(0deg)",
                                transition:
                                    "0.2s"
                            }}
                        >
                            ▼
                        </span>

                    </div>

                    {/* ===============================
                        PAYMENT OPTIONS
                        ONLY SHOW WHEN CLICKED
                    =============================== */}

                    {showPaymentOptions && (

                        <div
                            style={{
                                marginTop:
                                    "12px"
                            }}
                        >

                            {/* CASH */}

                            <div
                                onClick={() =>
                                    selectPayment(
                                        "Cash on Delivery"
                                    )
                                }
                                style={{
                                    border:
                                        formData.payment_method ===
                                        "Cash on Delivery"
                                            ? "2px solid #e91e63"
                                            : "1px solid #ddd",

                                    borderRadius:
                                        "10px",

                                    padding:
                                        "14px",

                                    marginBottom:
                                        "10px",

                                    cursor:
                                        "pointer",

                                    backgroundColor:
                                        formData.payment_method ===
                                        "Cash on Delivery"
                                            ? "#fff0f6"
                                            : "#fff"
                                }}
                            >

                                <div
                                    style={{
                                        display:
                                            "flex",
                                        alignItems:
                                            "center",
                                        gap:
                                            "12px"
                                    }}
                                >

                                    <span
                                        style={{
                                            fontSize:
                                                "25px"
                                        }}
                                    >
                                        💵
                                    </span>

                                    <div
                                        style={{
                                            flex: 1
                                        }}
                                    >

                                        <strong>
                                            Cash on Delivery
                                        </strong>

                                        <div
                                            style={{
                                                fontSize:
                                                    "13px",
                                                color:
                                                    "#777"
                                            }}
                                        >
                                            Pay when your
                                            order arrives
                                        </div>

                                    </div>

                                    {formData.payment_method ===
                                        "Cash on Delivery" && (
                                        <span>
                                            ✅
                                        </span>
                                    )}

                                </div>

                            </div>

                            {/* SAFEPAY */}

                            <div
                                onClick={() =>
                                    selectPayment(
                                        "Safepay"
                                    )
                                }
                                style={{
                                    border:
                                        formData.payment_method ===
                                        "Safepay"
                                            ? "2px solid #e91e63"
                                            : "1px solid #ddd",

                                    borderRadius:
                                        "10px",

                                    padding:
                                        "14px",

                                    marginBottom:
                                        "10px",

                                    cursor:
                                        "pointer",

                                    backgroundColor:
                                        formData.payment_method ===
                                        "Safepay"
                                            ? "#fff0f6"
                                            : "#fff"
                                }}
                            >

                                <div
                                    style={{
                                        display:
                                            "flex",
                                        alignItems:
                                            "center",
                                        gap:
                                            "12px"
                                    }}
                                >

                                    <span
                                        style={{
                                            fontSize:
                                                "25px"
                                        }}
                                    >
                                        💳
                                    </span>

                                    <div
                                        style={{
                                            flex: 1
                                        }}
                                    >

                                        <strong>
                                            Safepay
                                        </strong>

                                        <div
                                            style={{
                                                fontSize:
                                                    "13px",
                                                color:
                                                    "#777"
                                            }}
                                        >
                                            Secure online
                                            payment
                                        </div>

                                    </div>

                                    {formData.payment_method ===
                                        "Safepay" && (
                                        <span>
                                            ✅
                                        </span>
                                    )}

                                </div>

                            </div>

                            {/* HUSBAND */}

                            <div
                                onClick={() =>
                                    selectPayment(
                                        "Husband"
                                    )
                                }
                                style={{
                                    border:
                                        formData.payment_method ===
                                        "Husband"
                                            ? "2px solid #e91e63"
                                            : "1px solid #ddd",

                                    borderRadius:
                                        "10px",

                                    padding:
                                        "14px",

                                    cursor:
                                        "pointer",

                                    backgroundColor:
                                        formData.payment_method ===
                                        "Husband"
                                            ? "#fff0f6"
                                            : "#fff"
                                }}
                            >

                                <div
                                    style={{
                                        display:
                                            "flex",
                                        alignItems:
                                            "center",
                                        gap:
                                            "12px"
                                    }}
                                >

                                    <span
                                        style={{
                                            fontSize:
                                                "25px"
                                        }}
                                    >
                                        ❤️
                                    </span>

                                    <div
                                        style={{
                                            flex: 1
                                        }}
                                    >

                                        <strong>
                                            Husband ❤️
                                        </strong>

                                        <div
                                            style={{
                                                fontSize:
                                                    "13px",
                                                color:
                                                    "#777"
                                            }}
                                        >
                                            Dummy payment
                                            option
                                        </div>

                                    </div>

                                    {formData.payment_method ===
                                        "Husband" && (
                                        <span>
                                            ✅
                                        </span>
                                    )}

                                </div>

                            </div>

                        </div>
                    )}

                </div>

                {/* ===============================
                    COUPON
                =============================== */}

                <div
                    className="card shadow-sm border-0 p-4 mb-4"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <h4
                        style={{
                            color: "#e91e63"
                        }}
                    >
                        🎟️ Coupon Code
                    </h4>

                    <div className="input-group mt-3">

                        <input
                            type="text"
                            className="form-control"
                            placeholder="Enter coupon code"
                            value={coupon}
                            onChange={(e) =>
                                setCoupon(
                                    e.target.value
                                )
                            }
                        />

                        <button
                            type="button"
                            className="btn btn-danger"
                            onClick={applyCoupon}
                            disabled={
                                couponLoading
                            }
                        >
                            {couponLoading
                                ? "Applying..."
                                : "Apply"}
                        </button>

                    </div>

                    {discount > 0 && (
                        <div
                            className="mt-2 fw-bold"
                            style={{
                                color: "green"
                            }}
                        >
                            ✅ {discount}% discount applied
                        </div>
                    )}

                </div>

                {/* ===============================
                    ORDER SUMMARY
                =============================== */}

                <div
                    className="card shadow-sm border-0 p-4 mb-4"
                    style={{
                        borderRadius: "15px"
                    }}
                >

                    <h4
                        className="mb-3"
                        style={{
                            color: "#e91e63"
                        }}
                    >
                        🧾 Order Summary
                    </h4>

                    <div
                        className="d-flex justify-content-between mb-2"
                    >

                        <span>
                            Subtotal
                        </span>

                        <strong>
                            Rs.{" "}
                            {subtotal.toFixed(2)}
                        </strong>

                    </div>

                    <div
                        className="d-flex justify-content-between mb-2"
                    >

                        <span>
                            Discount
                        </span>

                        <strong
                            style={{
                                color:
                                    discount > 0
                                        ? "green"
                                        : "#555"
                            }}
                        >
                            - Rs.{" "}
                            {discountAmount.toFixed(
                                2
                            )}
                        </strong>

                    </div>

                    <hr />

                    <div
                        className="d-flex justify-content-between"
                    >

                        <h5>
                            Total
                        </h5>

                        <h5
                            style={{
                                color:
                                    "#e91e63"
                            }}
                        >
                            Rs.{" "}
                            {finalTotal.toFixed(
                                2
                            )}
                        </h5>

                    </div>

                </div>

                {/* ===============================
                    PLACE ORDER
                =============================== */}

                <button
                    type="submit"
                    className="btn btn-danger w-100 py-3"
                    disabled={placingOrder}
                    style={{
                        borderRadius: "12px",
                        fontSize: "18px",
                        fontWeight: "bold"
                    }}
                >
                    {placingOrder
                        ? "Placing Order..."
                        : "🛒 Place Order"}
                </button>

                {/* ===============================
                    CONTINUE SHOPPING
                =============================== */}

                <button
                    type="button"
                    className="btn btn-outline-danger w-100 mt-3"
                    onClick={() =>
                        navigate("/products")
                    }
                    style={{
                        borderRadius: "12px"
                    }}
                >
                    ← Continue Shopping
                </button>

            </form>
        </div>
    );
}

export default Checkout;