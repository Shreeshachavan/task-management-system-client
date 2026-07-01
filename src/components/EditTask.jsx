import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { getTaskByID, updateTask } from "../../services/taskApi";
import "./EditTask.css";

const EditTask = () => {
    const { ID } = useParams();


console.log("Route ID:", ID);
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        status: "",
        startDate: "",
        endDate: ""
    });
    const fetchTask = async () => {
    try {
        const res = await getTaskByID(ID);
        console.log("FULL RESPONSE:", res);
        if (!res) {
            console.log("Response is undefined");
            return;
        }
        console.log("DATA:", res.data);
        setFormData({
            title: res.data.data.title,
            description: res.data.data.description,
            status: res.data.data.status,
            startDate: res.data.data.startDate,
            endDate: res.data.data.endDate
        });
    } catch (error) {
        console.log(error);
    }
};
    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            await updateTask(ID, formData);

            alert("Task updated successfully");

            navigate("/");
        } catch (error) {
            console.log(error);
            alert("Failed to update task");
        }
    };
 useEffect(() => {
        fetchTask();
    }, []);
    return (
        <div className="edit-container">
            <div className="edit-card">
                <h2>Edit Task</h2>

                <form onSubmit={handleSubmit}>
                    <input
                        type="text"
                        name="title"
                        value={formData.title}
                        onChange={handleChange}
                        placeholder="Title"
                    />

                    <textarea
                        name="description"
                        value={formData.description}
                        onChange={handleChange}
                        placeholder="Description"
                    />

                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Pending">
                            Pending
                        </option>

                        <option value="In-Progress">
                            In Progress
                        </option>

                        <option value="Completed">
                            Completed
                        </option>
                    </select>

                    <input
                        type="date"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                    />

                    <input
                        type="date"
                        name="endDate"
                        value={formData.endDate}
                        onChange={handleChange}
                    />

                    <div className="button-group">
                        <button
                            type="button"
                             className="cancel-btn"
                            onClick={() => navigate("/")}
                        >
                            Cancel
                        </button>

                        <button type="submit"
                          className="update-btn">
                          
                            Update Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditTask;