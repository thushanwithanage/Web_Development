import { toast } from 'react-toastify';

export const handleError = (e) => {
    if (!e.response) {
        toast.error("Unable to connect to the server. Please try again later.");
    } else {
        const errorMessage = e?.response?.data?.error || "An unexpected error occurred.";
        toast.error(errorMessage);
    }
};
