import { useEffect, useState } from "react";
import API from "../services/api";

function AdminOrders() {

    const [orders, setOrders] = useState([]);

    const [loading, setLoading] =
        useState(true);


    // ==========================================
    // FETCH ORDERS
    // ==========================================

    useEffect(() => {

        fetchOrders();

    }, []);


    const fetchOrders = async () => {

        try {

            setLoading(true);

            const token =
                localStorage.getItem("token");


            const response =
                await API.get(
                    "/api/orders/admin/all",
                    {
                        headers: {
                            Authorization:
                                `Bearer ${token}`
                        }
                    }
                );


            console.log(
                "ADMIN ORDERS:",
                response.data
            );


            if (
                response.data?.success &&
                Array.isArray(
                    response.data.orders
                )
            ) {

                setOrders(
                    response.data.orders
                );

            } else {

                setOrders([]);

            }

        }

        catch (error) {

            console.error(
                "FETCH ADMIN ORDERS ERROR:",
                error.response?.data ||
                error
            );

            setOrders([]);

            alert(
                error.response?.data?.message ||
                "Failed to load orders"
            );

        }

        finally {

            setLoading(false);

        }

    };


    // ==========================================
    // UPDATE STATUS
    // ==========================================

    const updateStatus = async (
        id,
        status
    ) => {

        try {

            const token =
                localStorage.getItem("token");


            await API.put(

                `/api/orders/${id}/status`,

                {
                    status: status
                },

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );


            alert(
                "Order Status Updated"
            );


            fetchOrders();

        }

        catch (error) {

            console.error(
                "STATUS ERROR:",
                error.response?.data ||
                error
            );


            alert(
                error.response?.data?.message ||
                "Failed to update status"
            );

        }

    };


    // ==========================================
    // CANCEL
    // ==========================================

    const cancelOrder = async (
        id
    ) => {

        if (
            !window.confirm(
                "Cancel this order?"
            )
        ) {

            return;

        }


        try {

            const token =
                localStorage.getItem("token");


            await API.put(

                `/api/orders/${id}/cancel`,

                {},

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );


            alert(
                "Order Cancelled Successfully"
            );


            fetchOrders();

        }

        catch (error) {

            console.error(
                "CANCEL ERROR:",
                error.response?.data ||
                error
            );


            alert(
                error.response?.data?.message ||
                "Failed to cancel order"
            );

        }

    };


    // ==========================================
    // DELETE
    // ==========================================

    const deleteOrder = async (
        id
    ) => {

        if (
            !window.confirm(
                "Permanently delete this order?"
            )
        ) {

            return;

        }


        try {

            const token =
                localStorage.getItem("token");


            await API.delete(

                `/api/orders/${id}`,

                {
                    headers: {
                        Authorization:
                            `Bearer ${token}`
                    }
                }

            );


            alert(
                "Order Deleted Successfully"
            );


            fetchOrders();

        }

        catch (error) {

            console.error(
                "DELETE ERROR:",
                error.response?.data ||
                error
            );


            alert(
                error.response?.data?.message ||
                "Failed to delete order"
            );

        }

    };


    // ==========================================
    // LOADING
    // ==========================================

    if (loading) {

        return (

            <div
                className="container mt-5 text-center"
                style={{
                    minHeight: "70vh"
                }}
            >

                <h3 className="text-danger">

                    Loading Orders...

                </h3>

            </div>

        );

    }


    // ==========================================
    // PAGE
    // ==========================================

    return (

        <div
            className="container mt-5 mb-5"
        >

            <h2
                className="text-center text-danger mb-4"
            >

                📦 Admin Orders

            </h2>


            {orders.length === 0 ? (

                <div
                    className="alert alert-info text-center"
                >

                    No Orders Found

                </div>

            ) : (

                <div className="table-responsive">

                    <table
                        className="
                            table
                            table-bordered
                            table-hover
                            align-middle
                        "
                    >

                        <thead
                            className="table-danger"
                        >

                            <tr>

                                <th>
                                    ID
                                </th>

                                <th>
                                    Customer
                                </th>

                                <th>
                                    Phone
                                </th>

                                <th>
                                    Address
                                </th>

                                <th>
                                    Subtotal
                                </th>

                                <th>
                                    Discount
                                </th>

                                <th>
                                    Total
                                </th>

                                <th>
                                    Payment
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

                            {orders.map(
                                (order) => (

                                    <tr
                                        key={
                                            order.id
                                        }
                                    >

                                        <td>

                                            #
                                            {
                                                order.id
                                            }

                                        </td>


                                        <td>

                                            {
                                                order.full_name ||
                                                "N/A"
                                            }

                                        </td>


                                        <td>

                                            {
                                                order.phone ||
                                                "N/A"
                                            }

                                        </td>


                                        <td>

                                            {
                                                order.address ||
                                                "N/A"
                                            }

                                        </td>


                                        <td>

                                            Rs.{" "}

                                            {Number(
                                                order.subtotal ||
                                                0
                                            ).toFixed(2)}

                                        </td>


                                        <td>

                                            {
                                                Number(
                                                    order.discount ||
                                                    0
                                                )
                                            }%

                                        </td>


                                        <td>

                                            <strong
                                                className="text-danger"
                                            >

                                                Rs.{" "}

                                                {Number(
                                                    order.total_amount ||
                                                    0
                                                ).toFixed(2)}

                                            </strong>

                                        </td>


                                        <td>

                                            {
                                                order.payment_method ||
                                                "Cash on Delivery"
                                            }

                                        </td>


                                        <td>

                                            <select

                                                className="
                                                    form-select
                                                    form-select-sm
                                                "

                                                value={
                                                    order.status ||
                                                    "Pending"
                                                }

                                                onChange={(
                                                    e
                                                ) =>
                                                    updateStatus(
                                                        order.id,
                                                        e.target.value
                                                    )
                                                }

                                            >

                                                <option value="Pending">
                                                    Pending
                                                </option>

                                                <option value="Processing">
                                                    Processing
                                                </option>

                                                <option value="Shipped">
                                                    Shipped
                                                </option>

                                                <option value="Completed">
                                                    Completed
                                                </option>

                                                <option value="Cancelled">
                                                    Cancelled
                                                </option>

                                            </select>

                                        </td>


                                        <td>

                                            <div
                                                className="
                                                    d-flex
                                                    gap-2
                                                "
                                                style={{
                                                    minWidth:
                                                        "180px"
                                                }}
                                            >

                                                {order.status !==
                                                    "Cancelled" && (

                                                    <button

                                                        className="
                                                            btn
                                                            btn-warning
                                                            btn-sm
                                                        "

                                                        onClick={() =>
                                                            cancelOrder(
                                                                order.id
                                                            )
                                                        }

                                                    >

                                                        ❌ Cancel

                                                    </button>

                                                )}


                                                <button

                                                    className="
                                                        btn
                                                        btn-danger
                                                        btn-sm
                                                    "

                                                    onClick={() =>
                                                        deleteOrder(
                                                            order.id
                                                        )
                                                    }

                                                >

                                                    🗑 Delete

                                                </button>

                                            </div>

                                        </td>

                                    </tr>

                                )
                            )}

                        </tbody>

                    </table>

                </div>

            )}

        </div>

    );

}

export default AdminOrders;