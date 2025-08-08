import { jwtDecode } from "jwt-decode";

export function getPrivilegeLevel(token) {
    try
    {
        if (token) {
            const user = jwtDecode(token);
            if (user.isAdmin)
            {
                return true;
            }
            else
            {
                return false;
            }
        }
    } catch (ex) {
        console.log("Inside exception");
        return null;
    }
}
export default getPrivilegeLevel;