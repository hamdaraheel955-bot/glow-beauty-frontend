import { useState } from "react";
import { useNavigate } from "react-router-dom";
import API from "../services/api";

function Register() {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        full_name: "",
        email: "",
        phone: "",
        password: ""
    });

    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        setLoading(true);

        try {

            const response = await API.post(
                "/api/users/register",
                formData
            );

            console.log("Register Response:", response.data);

            alert(
                response.data.message ||
                "Registration Successful"
            );

            navigate("/login");

        } catch (error) {

            console.error("Register Error:", error);

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );

        } finally {

            setLoading(false);

        }
    };

    return (

        <div
            className="container mt-5"
            style={{ maxWidth: "500px" }}
        >

            <h2 className="text-center text-danger mb-4">
                Create Account
            </h2>

            <form onSubmit={handleSubmit}>

                {/* FULL NAME */}

                <div className="mb-3">

                    <label className="form-label">
                        Full Name
                    </label>

                    <input
                        type="text"
                        name="full_name"
                        className="form-control"
                        placeholder="Enter your full name"
                        value={formData.full_name}
                        onChange={handleChange}
                        required
                    />

                </div>

                {/* EMAIL */}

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

                {/* PHONE */}

                <div className="mb-3">

                    <label className="form-label">
                        Phone
                    </label>

                    <input
                        type="text"
                        name="phone"
                        className="form-control"
                        placeholder="03XXXXXXXXX"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                    />

                </div>

                {/* PASSWORD */}

                <div className="mb-3">

                    <label className="form-label">
                        Password
                    </label>

                    <input
                        type="password"
                        name="password"
                        className="form-control"
                        placeholder="Enter password"
                        value={formData.password}
                        onChange={handleChange}
                        required
                        minLength="6"
                    />

                </div>

                {/* REGISTER BUTTON */}

                <button
                    type="submit"
                    className="btn btn-danger w-100"
                    disabled={loading}
                >

                    {loading
                        ? "Registering..."
                        : "Register"
                    }

                </button>

            </form>

        </div>
    );
}

export default Register;