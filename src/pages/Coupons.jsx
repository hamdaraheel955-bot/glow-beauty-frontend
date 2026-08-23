import { useEffect, useState } from "react";
import API from "../services/api";
import "./Coupons.css";

function Coupons() {

    const [coupons, setCoupons] = useState([]);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // FETCH COUPONS
    // =====================================================

    useEffect(() => {
        fetchCoupons();
    }, []);

    const fetchCoupons = async () => {

        try {

            const token =
                localStorage.getItem("token");

            if (!token) {
                setCoupons([]);
                setLoading(false);
                return;
            }

            const response = await API.get(
                "/api/coupons",
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                }
            );

            console.log(
                "COUPONS RESPONSE:",
                response.data
            );

            const data = response.data;

            const couponList =
                data?.coupons ||
                data?.data ||
                [];

            setCoupons(
                Array.isArray(couponList)
                    ? couponList
                    : []
            );

        } catch (error) {

            console.error(
                "COUPONS ERROR:",
                error
            );

            console.error(
                "COUPONS ERROR DATA:",
                error.response?.data
            );

            setCoupons([]);

        } finally {

            setLoading(false);

        }

    };


    // =====================================================
    // COPY COUPON
    // =====================================================

    const copyCoupon = async (code) => {

        try {

            await navigator.clipboard.writeText(code);

            alert(
                `🎟 Coupon Copied: ${code}`
            );

        } catch (error) {

            console.error(
                "Copy error:",
                error
            );

            alert(
                "Unable to copy coupon"
            );

        }

    };


    // =====================================================
    // LOADING
    // =====================================================

    if (loading) {

        return (

            <div className="coupons-page">

                <div className="coupons-loading">

                    <div className="coupon-spinner"></div>

                    <h3>
                        Loading Coupons...
                    </h3>

                    <p>
                        Please wait 💖
                    </p>

                </div>

            </div>

        );

    }


    // =====================================================
    // PAGE
    // =====================================================

    return (

        <div className="coupons-page">

            {/* =================================================
                HEADER
            ================================================= */}

            <div className="coupons-header">

                <div className="coupon-header-icon">
                    🎟️
                </div>

                <div>

                    <h1>
                        Available Coupons
                    </h1>

                    <p>
                        Save more on your favorite
                        Glow Beauty products 💖
                    </p>

                </div>

            </div>


            {/* =================================================
                COUPONS
            ================================================= */}

            {coupons.length === 0 ? (

                <div className="no-coupons">

                    <div className="no-coupon-icon">
                        🎟️
                    </div>

                    <h2>
                        No Coupons Available
                    </h2>

                    <p>
                        There are currently no active
                        coupons available.
                    </p>

                </div>

            ) : (

                <div className="coupons-container">

                    {coupons.map((coupon) => (

                        <div
                            className="coupon-card"
                            key={coupon.id}
                        >

                            {/* LEFT */}

                            <div className="coupon-main">

                                <div className="coupon-discount-circle">

                                    <span>
                                        {coupon.discount}%
                                    </span>

                                    <small>
                                        OFF
                                    </small>

                                </div>


                                <div className="coupon-details">

                                    <span className="coupon-label">
                                        COUPON CODE
                                    </span>

                                    <h2>
                                        {coupon.code}
                                    </h2>

                                    <p>
                                        Get{" "}
                                        <strong>
                                            {coupon.discount}%
                                        </strong>{" "}
                                        discount on your order.
                                    </p>

                                    <div className="coupon-expiry">

                                        📅 Expiry:{" "}

                                        <strong>
                                            {
                                                coupon.expiry_date
                                                    ? new Date(
                                                        coupon.expiry_date
                                                    ).toLocaleDateString()
                                                    : "No expiry"
                                            }
                                        </strong>

                                    </div>

                                </div>

                            </div>


                            {/* RIGHT */}

                            <div className="coupon-action">

                                <button
                                    type="button"
                                    onClick={() =>
                                        copyCoupon(
                                            coupon.code
                                        )
                                    }
                                >
                                    📋 Copy Coupon
                                </button>

                            </div>


                            {/* DOTTED LINE */}

                            <div className="coupon-cut-line"></div>

                            <div className="coupon-circle coupon-circle-left"></div>

                            <div className="coupon-circle coupon-circle-right"></div>

                        </div>

                    ))}

                </div>

            )}

        </div>

    );

}

export default Coupons;