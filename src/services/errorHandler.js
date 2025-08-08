import { toast } from 'react-toastify';

export const handleError = (e) => {
    if (!e.response) {
        toast.error("The backend server is currently unavailable. Please try again later.");
    } else {
        const errorMessage = e?.response?.data?.error || "An unexpected error occurred.";
        toast.error(errorMessage);
    }
};
