export function validateRegisterForm({ uname, email, password }) {
    const errors = {};
    if (!uname || uname.length < 3) {
        errors.uname = "Enter username. Must be atleast 3 characters";
    }
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.email = "Invalid email address";
    }
    if (!password || password.length < 7) {
        errors.password = "Enter password. Must be atleast 7 characters";
    }
    return errors;
}
