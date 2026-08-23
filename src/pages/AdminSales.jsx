import { useEffect, useState } from "react";
import API from "../services/api";

function AdminSales() {

    const [sales, setSales] = useState({
        totalSales: 0,
        totalOrders: 0,
        orders: []
    });



    useEffect(()=>{

        fetchSales();

    },[]);





    const fetchSales = async()=>{

        try{


            const token = localStorage.getItem("token");


            const response = await API.get(

                "/api/admin/sales",

                {

                    headers:{
                        Authorization:`Bearer ${token}`
                    }

                }

            );


            setSales(response.data);



        }
        catch(error){


            console.log(error);


            alert(

                error.response?.data?.message ||
                "Failed to load sales"

            );


        }

    };







    return (

        <div className="container mt-5">


            <h2 className="text-center text-danger mb-4">

                💰 Sales Report

            </h2>





            <div className="row mb-4">



                <div className="col-md-6">


                    <div className="card shadow text-center">


                        <div className="card-body">


                            <h3>
                                💰
                            </h3>


                            <h4>
                                Rs. {sales.totalSales}
                            </h4>


                            <p>
                                Total Sales
                            </p>


                        </div>


                    </div>


                </div>





                <div className="col-md-6">


                    <div className="card shadow text-center">


                        <div className="card-body">


                            <h3>
                                📦
                            </h3>


                            <h4>
                                {sales.totalOrders}
                            </h4>


                            <p>
                                Total Orders
                            </p>


                        </div>


                    </div>


                </div>



            </div>







            <h4 className="mb-3">

                Order Sales Details

            </h4>





            {

                sales.orders?.length === 0

                ?

                (

                    <div className="alert alert-info">

                        No Sales Data Found

                    </div>

                )

                :

                (

                    <div className="table-responsive">


                        <table className="table table-bordered shadow">


                            <thead className="table-danger">


                                <tr>


                                    <th>
                                        Order ID
                                    </th>


                                    <th>
                                        Amount
                                    </th>


                                    <th>
                                        Status
                                    </th>


                                    <th>
                                        Date
                                    </th>


                                </tr>


                            </thead>



                            <tbody>


                            {

                                sales.orders?.map(order=>(


                                    <tr key={order.id}>


                                        <td>
                                            #{order.id}
                                        </td>


                                        <td>
                                            Rs. {order.total_amount}
                                        </td>


                                        <td>
                                            {order.status}
                                        </td>


                                        <td>

                                            {
                                                order.order_date
                                                ?
                                                new Date(
                                                    order.order_date
                                                ).toLocaleDateString()
                                                :
                                                "N/A"
                                            }

                                        </td>


                                    </tr>


                                ))

                            }


                            </tbody>



                        </table>


                    </div>

                )

            }



        </div>

    );

}


export default AdminSales;