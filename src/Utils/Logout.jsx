import cookie from 'js-cookie'

function Logout() {
    try {

        cookie.remove("token");
        alert("Logout Successful")
        window.location.href = "/";
    }
    catch (e) {
        window.location.href = "/dashboard";
    }
}

export default Logout