import { toast } from 'react-toastify';
import axios from "axios";

import config from '../services/config';
import routes from '../services/routes';

export const handleError = (e, user) => {
    if (!e.response) {
        toast.error("Unable to connect to the server. Please try again later.");
    } else {
        const errorMessage = e?.response?.data?.error || "An unexpected error occurred.";
        toast.error(errorMessage);
    }

    if (
        e?.response?.status === 400 &&
        e?.response?.data?.error === "Invalid credentials" &&
        user
    ) {
        axios
            .put(`${config.apiUrl}${routes.auth.failedlogin}`, user)
            .then(({ data: failedlogin }) => {
                if (failedlogin?.response?.status === 204) {
                    toast.error("Account will be locked in 3 incorrect password attempts");
                }
            });
    }
};
