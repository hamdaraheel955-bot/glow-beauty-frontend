import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Cart() {

  const navigate = useNavigate();

  const [cart, setCart] = useState([]);

  useEffect(() => {
    fetchCart();
  }, []);

  // Fetch Cart
  const fetchCart = async () => {

    try {

      const token = localStorage.getItem("token");

      const response = await API.get("/cart/1", {

        headers: {
          Authorization: `Bearer ${token}`,
        },

      });

      setCart(response.data);

    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Failed to load cart");

    }

  };

  // Update Quantity
  const updateQuantity = async (id, quantity) => {

    try {

      const token = localStorage.getItem("token");

      await API.put(

        `/cart/${id}`,

        { quantity },

        {

          headers: {
            Authorization: `Bearer ${token}`,
          },

        }

      );

      fetchCart();

    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Update Failed");

    }

  };

  // Remove Item
  const removeItem = async (id) => {

    try {

      const token = localStorage.getItem("token");

      await API.delete(`/cart/${id}`, {

        headers: {
          Authorization: `Bearer ${token}`,
        },

      });

      alert("Item removed successfully");

      fetchCart();

    } catch (error) {

      console.log(error);

      alert(error.response?.data?.message || "Delete Failed");

    }

  };

  // Total Price
  const total = cart.reduce(

    (sum, item) => sum + item.price * item.quantity,

    0

  );

  return (

    <div className="container mt-5">

      <h2 className="text-center text-danger mb-4">
        🛒 My Cart
      </h2>

      {cart.length === 0 ? (

        <div className="alert alert-info text-center">
          Your cart is empty.
        </div>

      ) : (

        <>

          <div className="row">

            {cart.map((item) => (

              <div className="col-md-4 mb-4" key={item.id}>

                <div className="card shadow h-100">

                  <img
                    src={item.image}
                    alt={item.name}
                    className="card-img-top"
                    style={{
                      height: "220px",
                      objectFit: "cover",
                    }}
                  />

                  <div className="card-body">

                    <h5>{item.name}</h5>

                    <h6 className="text-danger">
                      Rs. {item.price}
                    </h6>

                    <div className="d-flex justify-content-center align-items-center my-3">

                      <button
                        className="btn btn-outline-danger"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity - 1)
                        }
                        disabled={item.quantity <= 1}
                      >
                        -
                      </button>

                      <span className="mx-3 fw-bold">
                        {item.quantity}
                      </span>

                      <button
                        className="btn btn-outline-danger"
                        onClick={() =>
                          updateQuantity(item.id, item.quantity + 1)
                        }
                      >
                        +
                      </button>

                    </div>

                    <button
                      className="btn btn-danger w-100"
                      onClick={() => removeItem(item.id)}
                    >
                      Remove
                    </button>

                  </div>

                </div>

              </div>

            ))}

          </div>

          <div className="card shadow mt-4">

            <div className="card-body">

              <h3 className="text-end">
                Total:
                <span className="text-danger">
                  {" "}
                  Rs. {total}
                </span>
              </h3>

              <button
                className="btn btn-success w-100 mt-3"
                onClick={() =>
                  navigate("/checkout", {
                    state: {
                      total: total,
                    },
                  })
                }
              >
                Proceed to Checkout
              </button>

            </div>

          </div>

        </>

      )}

    </div>

  );

}

export default Cart;