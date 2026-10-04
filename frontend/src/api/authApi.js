import api from "./axios";

export const loginUser = (data) => {
    console.log("Data",data);

    return api.post("/auth/login", data);
};