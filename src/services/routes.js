// Frontend routes
const routes = {
    home: "/",
    register: "/register",
    admin: "/admin",
    petlist: "/plist",
    dashboard: "/chart",

    // Backend API routes
    auth: {
        login: "/auth",
        signup: "/auth/signup",
        failedlogin: "/auth/failedlogin",
    },
    pet: {
        pettypes: "pet/types",
        email: "pet/email",
    }
};

export default routes;