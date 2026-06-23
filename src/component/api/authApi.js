import { BASE_URL } from "../../constants/api";
import axios from "axios";

const validateEmail = (email) => {
    return String(email)
        .toLowerCase()
        .match(
            /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
        )
}
const validatePassword = (password) => {
    if(password.length < 8) {
        return false;
    }
    return true;
}

const login = async (email, password) => {
    if (!validateEmail(email)) {
        throw new Error("Invalid email");
    }
    if (!validatePassword(password)) {
        throw new Error("Invalid email");
    }
    console.log("Login Attempt");
    const response = await axios.post(`${BASE_URL}/login`, {
            email: email,
            password: password
        }).then((response) => {
            console.log(response);
            localStorage.setItem('refreshToken', response.data.refreshToken);
            localStorage.setItem('accessToken', response.data.accessToken);
            console.log(response);
        }).catch((error) => {
            console.log(error);
        }
    );


}


export {
    login,
}




    
