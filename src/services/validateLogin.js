export function validateLoginForm({ email, password }, setErrors) {
    const errors = {};
    if (!email || !/\S+@\S+\.\S+/.test(email)) {
        errors.email = "Invalid email address";
    }
    if (!password || password.length < 7) {
        errors.password = "Enter password";
    }
    setErrors(errors);
    return errors;
}
