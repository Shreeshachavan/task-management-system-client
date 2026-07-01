import React, { useState } from "react";
import { Link } from "react-router-dom";
import { useNavigate } from "react-router-dom";
import { loginUser } from "../../services/userApi";
import "./Login.css"


const Login = () => {
    
    const [showPassword, setShowPassword] = useState(false);
const navigate = useNavigate();
    const [formData, setFormData] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        const res = await loginUser(formData);

        localStorage.setItem(
            "token",
            res.data.token
        );

        localStorage.setItem(
            "user",
            JSON.stringify(res.data.user)
        );

        alert("Login Successful");

        navigate("/");

    } catch (error) {

        console.log(error);

        alert(
            error.response?.data?.msg ||
            "Login Failed"
        );
    }
};
    return (
        <div className="auth-container">

            <div className="auth-left">

                <div className="brand">
                    ✓ TaskFlow
                </div>

                <h1>
                    Organize.
                    <br />
                    Prioritize.
                    <br />
                    Get things done.
                </h1>

                <p>
                    Manage your tasks efficiently
                    and stay productive every day.
                </p>

            </div>

            <div className="auth-right">

                <div className="auth-card">

                    <h2>Welcome Back!</h2>

                    <p className="subtitle">
                        Login to your account
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">
                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                placeholder="Enter your email"
                            />
                        </div>

                        <div className="form-group">
                            <label>Password</label>

                            <div className="password-wrapper">

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    value={formData.password}
                                    onChange={handleChange}
                                    placeholder="Enter password"
                                />

                                <button
                                    type="button"
                                    className="show-btn"
                                    onClick={() =>
                                        setShowPassword(
                                            !showPassword
                                        )
                                    }
                                >
                                    {showPassword
                                        ? "Hide"
                                        : "Show"}
                                </button>

                            </div>

                        </div>

                        <button
                            type="submit"
                            className="auth-btn"
                        >
                            Login
                        
                        </button>

                    </form>

                    <p className="switch-auth">

                        Don't have an account?

                        <Link to="/register">
                            Register
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
};

export default Login;