import API from "./api";

export const registerUser = (userData) =>
    API.post("/user/register", userData);

export const loginUser = (userData) =>
    API.post("/user/login", userData);

export const getUserInfo = () =>
    API.get("/user/getUserInfo");

export const updateProfile = (id, userData) =>
    API.patch(`/user/updateProfile/${id}`, userData);

