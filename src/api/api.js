import axios from "axios";

const api = axios.create({
    baseURL: "http://localhost:8080",
    headers: {
        "Content-Type" : "application/json"
    }
});

//모든 요청에 JWT 자동 추가
api.interceptors.request.use((config) => {

    const token = localStorage.getItem("token");    
    console.log("전송할 JWT:", token);

    if(token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;

});

export default api;