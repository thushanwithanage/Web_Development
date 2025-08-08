import React from 'react';
import "../css/login.css";

const LoginForm = ({ email, password, errors, changeHandler, submitHandler, handleRegisterClick }) => {
    return (
        <div className="container mt-5">
            <div className="row justify-content-center">
                <div className="col-md-4">
                    <div className="card p-4 shadow-sm">
                        <h3 className="text-center mb-4">Pet Shop</h3>
                        <form onSubmit={submitHandler}>
                            <div className="form-group">
                                <label htmlFor="email">Email</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={email}
                                    onChange={changeHandler}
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
                                    onChange={changeHandler}
                                    placeholder="Enter password"
                                    className="form-control"
                                    id="password"
                                />
                                {errors.password && <div className="text-danger">{errors.password}</div>}
                            </div>
                            <div className="form-group mt-4">
                                <button type="submit" className="btn btn-primary w-100">
                                    Sign In
                                </button>
                            </div>
                            <div className="form-group mt-2">
                                <button type="button" className="btn btn-secondary w-100" onClick={handleRegisterClick}>
                                    Register
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default LoginForm;