import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Login() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const [loading, setLoading] = useState(false);


    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });

    };


    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);


        try {

            const { data } = await API.post(
                "/api/users/login",
                formData
            );


            localStorage.setItem(
                "token",
                data.token
            );


            if (data.user) {

                localStorage.setItem(
                    "user",
                    JSON.stringify(data.user)
                );

            }


            alert(
                data.message || "Login Successful"
            );


            if (data.user?.role === "admin") {

                navigate("/admin");

            } else {

                navigate("/");

            }


        } catch (error) {

            console.log(error);

            alert(
                error.response?.data?.message ||
                "Login Failed"
            );


        } finally {

            setLoading(false);

        }

    };


    return (

        <div 
            className="container mt-5"
            style={{maxWidth:"500px"}}
        >

            <h2 className="text-center text-danger mb-4">
                Login
            </h2>


            <form onSubmit={handleSubmit}>


                <div className="mb-3">

                    <label className="form-label">
                        Email
                    </label>


                    <input
                        type="email"
                        name="email"
                        className="form-control"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                    />

                </div>



                <div className="mb-3">

                    <label className="form-label">
                        Password
                    </label>


                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter your password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                    />

                </div>



                <button
                    type="submit"
                    className="btn btn-danger w-100"
                    disabled={loading}
                >

                    {
                        loading
                        ?
                        "Logging In..."
                        :
                        "Login"
                    }

                </button>


            </form>


        </div>

    );

}

export default Login;