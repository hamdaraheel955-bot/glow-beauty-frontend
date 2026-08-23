import { useEffect, useState } from "react";
import API from "../services/api";

function AdminCoupons() {

    const [coupons, setCoupons] = useState([]);

    const [loading, setLoading] = useState(true);

    const [editingId, setEditingId] = useState(null);

    const [formData, setFormData] = useState({
        code: "",
        discount: "",
        expiry_date: "",
        status: "Active"
    });


    // =========================================
    // LOAD COUPONS
    // =========================================

    useEffect(() => {

        fetchCoupons();

    }, []);


    // =========================================
    // FETCH COUPONS
    // =========================================

    const fetchCoupons = async () => {

        try {

            setLoading(true);

            const token =
                localStorage.getItem("token");


            const response = await API.get(
                "/api/coupons",
                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }
            );


            console.log(
                "COUPON RESPONSE:",
                response.data
            );


            if (
                response.data?.success &&
                Array.isArray(
                    response.data.coupons
                )
            ) {

                setCoupons(
                    response.data.coupons
                );

            }

            else if (
                Array.isArray(response.data)
            ) {

                setCoupons(
                    response.data
                );

            }

            else {

                setCoupons([]);

            }


        }

        catch (error) {

            console.error(
                "FETCH COUPONS ERROR:",
                error
            );

            console.error(
                "ERROR RESPONSE:",
                error.response?.data
            );


            setCoupons([]);


            alert(
                error.response?.data?.message ||
                "Failed to Load Coupons"
            );

        }

        finally {

            setLoading(false);

        }

    };


    // =========================================
    // HANDLE INPUT
    // =========================================

    const handleChange = (e) => {

        setFormData({

            ...formData,

            [e.target.name]:
                e.target.value

        });

    };


    // =========================================
    // RESET FORM
    // =========================================

    const resetForm = () => {

        setFormData({

            code: "",
            discount: "",
            expiry_date: "",
            status: "Active"

        });

        setEditingId(null);

    };


    // =========================================
    // CREATE / UPDATE
    // =========================================

    const saveCoupon = async (e) => {

        e.preventDefault();


        try {

            const token =
                localStorage.getItem("token");


            const data = {

                code:
                    formData.code
                        .trim()
                        .toUpperCase(),

                discount:
                    Number(formData.discount),

                expiry_date:
                    formData.expiry_date,

                status:
                    formData.status

            };


            if (!data.code) {

                alert(
                    "Please enter coupon code"
                );

                return;

            }


            if (
                !data.discount ||
                data.discount <= 0 ||
                data.discount > 100
            ) {

                alert(
                    "Discount must be between 1 and 100"
                );

                return;

            }


            if (!data.expiry_date) {

                alert(
                    "Please select expiry date"
                );

                return;

            }


            // =====================================
            // UPDATE
            // =====================================

            if (editingId) {

                const response =
                    await API.put(

                        `/api/coupons/${editingId}`,

                        data,

                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }

                    );


                console.log(
                    "UPDATE COUPON:",
                    response.data
                );


                alert(
                    "✅ Coupon Updated Successfully"
                );

            }

            // =====================================
            // CREATE
            // =====================================

            else {

                const response =
                    await API.post(

                        "/api/coupons/create",

                        data,

                        {
                            headers: {
                                Authorization:
                                    `Bearer ${token}`
                            }
                        }

                    );


                console.log(
                    "CREATE COUPON:",
                    response.data
                );


                alert(
                    "✅ Coupon Created Successfully"
                );

            }


            resetForm();

            await fetchCoupons();

        }

        catch (error) {

            console.error(
                "SAVE COUPON ERROR:",
                error
            );

            console.error(
                "ERROR RESPONSE:",
                error.response?.data
            );


            alert(
                error.response?.data?.message ||
                "Coupon operation failed"
            );

        }

    };


    // =========================================
    // DELETE COUPON
    // =========================================

    const deleteCoupon = async (id) => {

        if (
            !window.confirm(
                "Delete this coupon?"
            )
        ) {

            return;

        }


        try {

            const token =
                localStorage.getItem("token");


            await API.delete(

                `/api/coupons/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );


            alert(
                "✅ Coupon Deleted Successfully"
            );


            fetchCoupons();

        }

        catch (error) {

            console.error(
                "DELETE COUPON ERROR:",
                error
            );


            alert(
                error.response?.data?.message ||
                "Delete Failed"
            );

        }

    };


    // =========================================
    // EDIT COUPON
    // =========================================

    const editCoupon = (coupon) => {

        setEditingId(coupon.id);


        setFormData({

            code:
                coupon.code || "",

            discount:
                coupon.discount || "",

            expiry_date:
                coupon.expiry_date
                    ?.split("T")[0] ||
                "",

            status:
                coupon.status || "Active"

        });


        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    };


    // =========================================
    // LOADING
    // =========================================

    if (loading) {

        return (

            <div
                className="container mt-5 text-center"
                style={{
                    minHeight: "60vh"
                }}
            >

                <h3 className="text-danger">

                    Loading Coupons...

                </h3>

            </div>

        );

    }


    // =========================================
    // PAGE
    // =========================================

    return (

        <div className="container mt-5">

            <h2 className="text-center text-danger mb-4">

                🎟 Admin Coupon Management

            </h2>


            {/* =====================================
                CREATE / UPDATE FORM
            ===================================== */}

            <div className="card shadow mb-4">

                <div className="card-body">

                    <h4 className="mb-3">

                        {editingId
                            ? "✏️ Update Coupon"
                            : "➕ Create Coupon"
                        }

                    </h4>


                    <form
                        onSubmit={saveCoupon}
                    >

                        {/* CODE */}

                        <input
                            className="form-control mb-3"
                            name="code"
                            placeholder="Coupon Code e.g. SAVE20"
                            value={formData.code}
                            onChange={handleChange}
                            required
                        />


                        {/* DISCOUNT */}

                        <input
                            className="form-control mb-3"
                            type="number"
                            name="discount"
                            placeholder="Discount %"
                            min="1"
                            max="100"
                            value={formData.discount}
                            onChange={handleChange}
                            required
                        />


                        {/* EXPIRY */}

                        <input
                            className="form-control mb-3"
                            type="date"
                            name="expiry_date"
                            value={
                                formData.expiry_date
                            }
                            onChange={handleChange}
                            required
                        />


                        {/* STATUS */}

                        <select
                            className="form-control mb-3"
                            name="status"
                            value={
                                formData.status
                            }
                            onChange={handleChange}
                        >

                            <option value="Active">
                                Active
                            </option>

                            <option value="Inactive">
                                Inactive
                            </option>

                        </select>


                        {/* SAVE */}

                        <button
                            type="submit"
                            className={`btn w-100 ${
                                editingId
                                    ? "btn-warning"
                                    : "btn-success"
                            }`}
                        >

                            {editingId
                                ? "Update Coupon"
                                : "Create Coupon"
                            }

                        </button>


                        {/* CANCEL */}

                        {editingId && (

                            <button
                                type="button"
                                className="btn btn-secondary w-100 mt-2"
                                onClick={resetForm}
                            >
                                Cancel Edit
                            </button>

                        )}

                    </form>

                </div>

            </div>


            {/* =====================================
                COUPON TABLE
            ===================================== */}

            <div className="card shadow">

                <div className="card-body">

                    <h4 className="mb-3">

                        All Coupons

                    </h4>


                    <div className="table-responsive">

                        <table className="table table-bordered table-hover">

                            <thead className="table-danger">

                                <tr>

                                    <th>
                                        ID
                                    </th>

                                    <th>
                                        Code
                                    </th>

                                    <th>
                                        Discount
                                    </th>

                                    <th>
                                        Expiry
                                    </th>

                                    <th>
                                        Status
                                    </th>

                                    <th>
                                        Action
                                    </th>

                                </tr>

                            </thead>


                            <tbody>

                                {coupons.length === 0 ? (

                                    <tr>

                                        <td
                                            colSpan="6"
                                            className="text-center"
                                        >

                                            No Coupons Found

                                        </td>

                                    </tr>

                                ) : (

                                    coupons.map(
                                        (coupon) => (

                                            <tr
                                                key={
                                                    coupon.id
                                                }
                                            >

                                                <td>
                                                    {
                                                        coupon.id
                                                    }
                                                </td>


                                                <td>

                                                    <strong>
                                                        {
                                                            coupon.code
                                                        }
                                                    </strong>

                                                </td>


                                                <td>

                                                    {
                                                        coupon.discount
                                                    }%

                                                </td>


                                                <td>

                                                    {
                                                        coupon.expiry_date
                                                            ?.split(
                                                                "T"
                                                            )[0]
                                                    }

                                                </td>


                                                <td>

                                                    <span
                                                        className={
                                                            coupon.status ===
                                                            "Active"
                                                                ? "badge bg-success"
                                                                : "badge bg-secondary"
                                                        }
                                                    >

                                                        {
                                                            coupon.status
                                                        }

                                                    </span>

                                                </td>


                                                <td>

                                                    <button
                                                        className="btn btn-primary btn-sm me-2"
                                                        onClick={() =>
                                                            editCoupon(
                                                                coupon
                                                            )
                                                        }
                                                    >

                                                        Edit

                                                    </button>


                                                    <button
                                                        className="btn btn-danger btn-sm"
                                                        onClick={() =>
                                                            deleteCoupon(
                                                                coupon.id
                                                            )
                                                        }
                                                    >

                                                        Delete

                                                    </button>

                                                </td>

                                            </tr>

                                        )
                                    )

                                )}

                            </tbody>

                        </table>

                    </div>

                </div>

            </div>

        </div>

    );

}

export default AdminCoupons;