export function validateRegisterForm({ uname, email, password }) {
    const errors = {};
    if (!uname) {
        errors.uname = "Enter username";
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.email = "Invalid email address";
    }
    if (!password || password.length < 7) {
        errors.password = "Enter password. Must be atleast 7 characters";
    }
    return errors;
}
