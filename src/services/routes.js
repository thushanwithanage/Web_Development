// Frontend routes
const routes = {
    home: "/",
    register: "/register",
    admin: "/admin",
    petlist: "/plist",
    dashboard: "/user/profile",

    // Backend API routes
    auth: {
        login: "/auth",
        signup: "/auth/signup",
        logout: "/auth/logout",
    },
    user: {
        getProfile: "/api/user/profile",
        updateProfile: "/api/user/update",
    }
};

export default routes;