import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { getPrivilegeLevel } from '../services/authService';
import { validateRegisterForm } from '../services/validateRegistration';

import "../css/login.css";
import config from '../services/config';

class Register extends Component {
    state = {
        uname: "",
        email: "",
        password: "",
        showErrorAlert: false,
        alertHeading: "",
        alertData: "",
        redirectTo: null,
        redirectToLogin: false,
        errors: {}
    };

    changeHandler = (e) => {
        const { name, value } = e.target;

        this.setState(prevState => ({
            [name]: value,
            errors: { ...prevState.errors, [name]: '' }
        }));
    };

    handleLoginClick = () => {
        this.setState({ redirectToLogin: "/" });
    };

    submitHandler = async (e) => {
        e.preventDefault();
        let user = {
            uname: this.state.uname,
            email: this.state.email,
            password: this.state.password,
        };

        const errors = validateRegisterForm(this.state);
        if (Object.keys(errors).length > 0) {
            this.setState({ errors });
            return;
        }

        try {
            const { data } = await axios.post(`${config.apiUrl}/auth/signup`, user);
            const regUser = getPrivilegeLevel(data.token);

            if (regUser && regUser.isAdmin) {
                this.setState({ redirectTo: "/admin" });
            }
            else if (regUser && !regUser.isAdmin) {
                this.setState({ redirectTo: "/plist" });
            }
            else {
                this.setState({ redirectTo: "/" });
            }
        } catch (e)
        {
            if (!e.response) {
                toast.error("The backend server is currently unavailable. Please try again later.");
            } else {
                toast.error(e?.response?.data?.error || "An unexpected error occurred.");
            }
        }
    };

    render() {
        if (this.state.redirectTo) {
            return <Navigate to={this.state.redirectTo} replace />;
        }
        if (this.state.redirectToLogin) {
            return <Navigate to={this.state.redirectToLogin} replace />;
        }

        const { uname, email, password, errors } = this.state;
        return (
            <div className="container mt-5">
                <div className="row justify-content-center">
                    <div className="col-md-4">
                        <div className="card p-4 shadow-sm">
                            <h3 className="text-center mb-4">Pet Shop</h3>
                            <form onSubmit={this.submitHandler}>
                                <div className="form-group">
                                    <label htmlFor="uname">Username</label>
                                    <input
                                        type="text"
                                        name="uname"
                                        value={uname}
                                        onChange={this.changeHandler}
                                        placeholder="Enter username"
                                        className="form-control"
                                        id="uname"
                                    />
                                    {errors.uname && <div className="text-danger">{errors.uname}</div>}
                                </div>
                                <div className="form-group mt-3">
                                    <label htmlFor="email">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={email}
                                        onChange={this.changeHandler}
                                        placeholder="Enter email"
                                        className="form-control"
                                        id="email"
                                    />
                                    {errors.email && <div className="text-danger">{errors.email}</div>}
                                </div>
                                <div className="form-group mt-3">
                                    <label htmlFor="password">Password</label>
                                    <input
                                        type="password"
                                        name="password"
                                        value={password}
                                        onChange={this.changeHandler}
                                        placeholder="Enter password"
                                        className="form-control"
                                        id="password"
                                    />
                                    {errors.password && <div className="text-danger">{errors.password}</div>}
                                </div>
                                <div className="form-group mt-4">
                                    <button type="submit" className="btn btn-primary w-100">
                                        Sign Up
                                    </button>
                                </div>
                                <div className="form-group mt-2">
                                    <button type="button" className="btn btn-secondary w-100" onClick={this.handleLoginClick}>
                                        Log In
                                    </button>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>

                <ToastContainer />
            </div>
        );
    }
}

export default Register;