import cookie from "js-cookie";


function CheckToken() {
    let token = cookie.get("token");
    if (token) {
        return token;
    } else {
        return null;
    }
}

export default CheckToken;