import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function RecentlyViewed() {

    const navigate = useNavigate();

    const [products, setProducts] =
        useState([]);


    // ==========================================
    // LOAD RECENTLY VIEWED
    // ==========================================

    useEffect(() => {

        loadRecentlyViewed();

    }, []);


    const loadRecentlyViewed = () => {

        try {

            const stored =
                localStorage.getItem(
                    "recentlyViewed"
                );


            if (!stored) {

                setProducts([]);

                return;

            }


            const data =
                JSON.parse(stored);


            if (Array.isArray(data)) {

                setProducts(data);

            }

            else {

                setProducts([]);

            }

        }

        catch (error) {

            console.error(
                "RECENTLY VIEWED ERROR:",
                error
            );

            setProducts([]);

        }

    };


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
    // CLEAR
    // ==========================================

    const clearRecentlyViewed = () => {

        localStorage.removeItem(
            "recentlyViewed"
        );

        setProducts([]);

    };


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div
            className="container mt-5 mb-5"
            style={{
                minHeight: "70vh"
            }}
        >

            <div
                className="d-flex justify-content-between align-items-center mb-4"
            >

                <h2 className="text-danger">

                    👁 Recently Viewed

                </h2>


                {products.length > 0 && (

                    <button
                        className="btn btn-outline-danger"
                        onClick={
                            clearRecentlyViewed
                        }
                    >

                        Clear All

                    </button>

                )}

            </div>


            {/* EMPTY */}

            {products.length === 0 ? (

                <div
                    className="text-center p-5"
                    style={{
                        background:
                            "#fff5f8",
                        borderRadius:
                            "15px"
                    }}
                >

                    <h4 className="text-muted">

                        👁 No Viewed Products

                    </h4>


                    <p className="text-muted">

                        Products you view will
                        appear here.

                    </p>


                    <button
                        className="btn btn-danger"
                        onClick={() =>
                            navigate(
                                "/products"
                            )
                        }
                    >

                        Continue Shopping

                    </button>

                </div>

            ) : (

                <div className="row g-4">

                    {products.map(
                        (product) => (

                            <div
                                className="col-12 col-md-6 col-lg-4"
                                key={
                                    product.id
                                }
                            >

                                <div
                                    className="card h-100 shadow border-0"
                                >

                                    <img
                                        src={
                                            getImageUrl(
                                                product.image
                                            )
                                        }
                                        alt={
                                            product.name
                                        }
                                        style={{
                                            width:
                                                "100%",
                                            height:
                                                "250px",
                                            objectFit:
                                                "cover"
                                        }}
                                        onError={(
                                            e
                                        ) => {

                                            e.target.onerror =
                                                null;

                                            e.target.src =
                                                "/placeholder.jpg";

                                        }}
                                    />


                                    <div
                                        className="card-body text-center"
                                    >

                                        <h5 className="fw-bold">

                                            {
                                                product.name
                                            }

                                        </h5>


                                        {product.category && (

                                            <p className="text-muted mb-1">

                                                {
                                                    product.category
                                                }

                                            </p>

                                        )}


                                        {product.shade && (

                                            <p className="text-muted">

                                                Shade:{" "}
                                                {
                                                    product.shade
                                                }

                                            </p>

                                        )}


                                        <h5 className="text-danger">

                                            Rs.{" "}
                                            {Number(
                                                product.price ||
                                                0
                                            ).toFixed(2)}

                                        </h5>


                                        <button
                                            className="btn btn-danger w-100 mt-2"
                                            onClick={() =>
                                                navigate(
                                                    `/products/${product.id}`
                                                )
                                            }
                                        >

                                            👁 View Product

                                        </button>

                                    </div>

                                </div>

                            </div>

                        )
                    )}

                </div>

            )}

        </div>

    );

}

export default RecentlyViewed;