import React, { Component } from "react";
import { Navigate } from "react-router-dom";
import axios from "axios";
import { ToastContainer } from 'react-toastify';
import { getPrivilegeLevel } from '../services/authService';
import { validateLoginForm } from '../services/validateLogin';
import { handleError } from "../services/errorHandler";
import config from '../services/config';
import routes from '../services/routes';
import LoginForm from '../views/loginForm';

class Login extends Component {
    state = {
        email: "",
        password: "",
        showErrorAlert: false,
        alertHeading: "",
        alertData: "",
        redirectTo: null,
        redirectToRegister: false,
        errors: {}
    };

    changeHandler = (e) => {
        const { name, value } = e.target;

        this.setState(prevState => ({
            [name]: value,
            errors: { ...prevState.errors, [name]: '' }
        }));    };

    handleRegisterClick = () => {
        this.setState({ redirectToRegister: routes.register });
    };

    submitHandler = async (e) => {
        e.preventDefault();
        let user = {
            email: this.state.email,
            password: this.state.password,
        };

        const errors = validateLoginForm(this.state, (errors) => this.setState({ errors }));
        if (Object.keys(errors).length > 0) {
            return;
        }

        try 
        {
            const { data } = await axios.post(`${config.apiUrl}${routes.auth.login}`, user);
            const adminUser = getPrivilegeLevel(data.token);
            localStorage.setItem("authToken", data.token);

            if (adminUser) { console.log("admin user logging ok") }

            if (adminUser) {
                this.setState({ redirectTo: routes.admin })
            }
            else {
                this.setState({ redirectTo: routes.petlist })
            }

            //const email = user.email;
            //const { count } = await axios.put(`${config.apiUrl}${routes.auth.failedlogin}`, user);
            //console.log(count);

        } 
        catch (e) 
        {
            if (e?.response?.status === 400 && e?.response?.data?.error === "Invalid credentials") {
                const { failedlogin } = await axios.put(`${config.apiUrl}${routes.auth.failedlogin}`, user);
                if (failedlogin?.response?.status === 204) {
                    console.log("Account will be locked in 3 incorrect password attempts")
                }
            }
            handleError(e);
        }
    };

    render() {
        if (this.state.redirectTo) {
            return <Navigate to={this.state.redirectTo} replace />;
        }
        if (this.state.redirectToRegister) {
            return <Navigate to={this.state.redirectToRegister} replace />;
        }

        const { email, password, errors } = this.state;
        return (
            <div>
                <LoginForm
                    email={email}
                    password={password}
                    errors={errors}
                    changeHandler={this.changeHandler}
                    submitHandler={this.submitHandler}
                    handleRegisterClick={this.handleRegisterClick}
                />
                <ToastContainer />
            </div>
        );
    }
}

export default Login;