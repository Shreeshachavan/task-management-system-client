import axios from "axios";
import API from "./api";

export const createTask = (taskData) =>
    API.post("/task/create", taskData)

export const getAllTasks = () =>
    API.get("/task/get-all")

export const getTaskByID = (ID) => {
    console.log("Calling:", `/get-task/${ID}`);
    return API.get(`/task/get-task/${ID}`);
};

export const updateTask = (ID, taskData) =>
    API.put(`/task/update-task/${ID}`, taskData);

export const updateStatus = (ID, data) =>
    API.patch(`/task/updateStatus/${ID}`,data);

export const deleteTask = (ID) =>
    API.delete(`/task/delete/${ID}`)

export const searchTasks = (title) =>
    API.get(`task/search?title=${title}`);

export const filterTasks = (status) =>
    API.get(`/task/search?status=${status}`);
