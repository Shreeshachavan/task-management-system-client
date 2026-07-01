import React, { useState } from "react";
import { Link } from "react-router-dom";
import "./Login.css"
import { useNavigate } from "react-router-dom";
import { registerUser } from "../../services/userApi";



const Register = () => {

    const [showPassword, setShowPassword] =
        useState(false);
const navigate = useNavigate();
    const [formData, setFormData] =
        useState({
            username: "",
            email: "",
            contactnumber: "",
            password: ""
        });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]:
                e.target.value
        });
    };

    const handleSubmit = async (e) => {
    e.preventDefault();

    try {

        const res =
            await registerUser(formData);

        alert(
            res.data.msg ||
            "Registration Successful"
        );

        navigate("/login");

    } catch (error) {

        console.log(error);

        alert(
            error.response?.data?.msg ||
            "Registration Failed"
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
                    Create your
                    <br />
                    account
                    <br />
                    and get started
                </h1>

                <p>
                    Manage tasks,
                    collaborate with your team
                    and achieve more.
                </p>

            </div>

            <div className="auth-right">

                <div className="auth-card">

                    <h2>Create Account</h2>

                    <p className="subtitle">
                        Fill in your details
                        to get started
                    </p>

                    <form onSubmit={handleSubmit}>

                        <div className="form-group">

                            <label>
                                Username
                            </label>

                            <input
                                type="text"
                                name="username"
                                value={
                                    formData.username
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter username"
                            />

                        </div>

                        <div className="form-group">

                            <label>Email</label>

                            <input
                                type="email"
                                name="email"
                                value={
                                    formData.email
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter email"
                            />

                        </div>

                        <div className="form-group">

                            <label>
                                Contact Number
                            </label>

                            <input
                                type="text"
                                name="contactnumber"
                                value={
                                    formData.contactnumber
                                }
                                onChange={
                                    handleChange
                                }
                                placeholder="Enter phone number"
                            />

                        </div>

                        <div className="form-group">

                            <label>
                                Password
                            </label>

                            <div className="password-wrapper">

                                <input
                                    type={
                                        showPassword
                                            ? "text"
                                            : "password"
                                    }
                                    name="password"
                                    value={
                                        formData.password
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Create password"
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
                            Register
                        </button>

                    </form>

                    <p className="switch-auth">

                        Already have an account?

                        <Link to="/login">
                            Login
                        </Link>

                    </p>

                </div>

            </div>

        </div>
    );
};

export default Register;