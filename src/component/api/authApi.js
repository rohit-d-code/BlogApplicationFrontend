import { BASE_URL } from "../../constants/api";
import axios from "axios";

const axiosAuthInstance = axios.create({
  baseURL: `${BASE_URL}`,
  headers: {
    "Content-Type": "application/json",
  }
});

const validateEmail = (email) => {
  return String(email)
    .toLowerCase()
    .match(
      /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|.(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/
    )
}

const validatePassword = (password) => {
  if(typeof password !== "string") {
    throw Error("password must be string. Input is of type: " + typeof password);
  }
  if(password.length < 8) {
    return false;
  }
  return true;
}

const signup = async (username, email, password, usertag) => {
  if(username == null || username === "" || typeof username !== "string" ||
    email == null || email === "" || typeof email !== "string" ||
    password == null || password === "" || typeof password !== "string" ||
    usertag == null || usertag === "" || typeof usertag !== "string") {
    throw new Error("Invalid input");
  }
  if(!validateEmail(email)) {
    throw new Error("Invalid email");
  }
  if(!validatePassword(password)) {
    throw new Error("Invalid password");
  }
  await axiosAuthInstance.post("/signup", {
    username: username,
    email: email,
    password: password,
    usertag: usertag
  }).then((response) => {
    const respData = response.data;
    console.log("[Signup]: ", respData);
  }).catch((error) => {
    if (error.response) {
      // Server responded with a non-2xx status (4xx, 5xx)
      console.error("[Signup] Server error:", error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but NO response received — server is down/unreachable
      console.error("[Signup] Server is down or unreachable:", error.request);
    } else {
      // Something went wrong setting up the request
      console.error("[Signup] Request setup error:", error.message);
    }
    console.log(error);
  });
  
}

const login = async (email, password) => {
  if (!validateEmail(email)) {
    throw new Error("Invalid email");
  }
  if (!validatePassword(password)) {
    throw new Error("Invalid email");
  }
  console.log("Login Attempt");
  const response = await axiosAuthInstance.post(
    "/login", {
    email: email,
    password: password
  }).then((response) => {
      console.log(response);
      localStorage.setItem("refreshToken", response.data.refreshToken);
      localStorage.setItem("accessToken", response.data.accessToken);
      console.log(response);
  }).catch((error) => {
    if (error.response) {
      // Server responded with a non-2xx status (4xx, 5xx)
      console.error("[Login] Server error:", error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but NO response received — server is down/unreachable
      console.error("[Login] Server is down or unreachable:", error.request);
    } else {
      // Something went wrong setting up the request
      console.error("[Login] Request setup error:", error.message);
    }
    console.log(error);
  });
}

const logout = () => {
  localStorage.removeItem("refreshToken");
  localStorage.removeItem("accessToken");
  window.location.replace("/");
  
}

const getNewAccessToken = async () => {
  const refreshToken = localStorage.getItem("refreshToken");
  if(!refreshToken) {
    throw new Error("[Error: getnewAccessToekn]: Refresh token not found");
  }

  axiosAuthInstance.post("/refreshtoken", {
    refreshToken: refreshToken
  }).then((response) => {
    localStorage.setItem("accessToken", response.data.accessToken);
  }).catch((error) => {
    if (error.response) {
      // Server responded with a non-2xx status (4xx, 5xx)
      console.error("[RefreshToken] Server error:", error.response.status, error.response.data);
    } else if (error.request) {
      // Request was made but NO response received — server is down/unreachable
      console.error("[RefreshToken] Server is down or unreachable:", error.request);
    } else {
      // Something went wrong setting up the request
      console.error("[RefreshToken] Request setup error:", error.message);
    }
    console.log(error);
  });
}

export {
  login,
  signup
}
