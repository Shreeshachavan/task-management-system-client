import React, { useState } from "react";
import { createTask } from "../../services/taskApi";
import { useNavigate } from "react-router-dom";
import "./CreateTask.css";

const CreateTask = () => {
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        description: "",
        startDate: "",
        endDate: ""
    });

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            const res = await createTask(formData);

            alert(res.data.msg);

            navigate("/");
        } catch (error) {
            console.log(error);

            alert(
                error.response?.data?.msg ||
                "Failed to create task"
            );
        }
    };

    return (
        <div className="create-task-container">
            <div className="create-task-card">
                <h2>Create New Task</h2>

                <form onSubmit={handleSubmit}>
                    <div className="form-group">
                        <label>Task Title</label>

                        <input
                            type="text"
                            name="title"
                            value={formData.title}
                            onChange={handleChange}
                            placeholder="Enter task title"
                            required
                        />
                    </div>

                    <div className="form-group">
                        <label>Description</label>

                        <textarea
                            name="description"
                            value={formData.description}
                            onChange={handleChange}
                            placeholder="Enter task description"
                            rows="5"
                            required
                        />
                    </div>

                    <div className="date-row">
                        <div className="form-group">
                            <label>Start Date</label>

                            <input
                                type="date"
                                name="startDate"
                                value={formData.startDate}
                                onChange={handleChange}
                                required
                            />
                        </div>

                        <div className="form-group">
                            <label>End Date</label>

                            <input
                                type="date"
                                name="endDate"
                                value={formData.endDate}
                                onChange={handleChange}
                                required
                            />
                        </div>
                    </div>

                    <div className="button-group">
                        <button
                            type="button"
                            className="cancel-btn"
                            onClick={() => navigate("/")}
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            className="create-btn"
                        >
                            Create Task
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTask;