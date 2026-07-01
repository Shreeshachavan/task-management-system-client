import React, {
    useEffect,
    useState
} from "react";

import {
    getTaskByID,
    deleteTask,
    updateStatus
} from "../../services/taskApi";

import {
    useParams,
    useNavigate
} from "react-router-dom";

import "./TaskDetails.css";

const TaskDetails = () => {

    const { id } = useParams();

    const navigate = useNavigate();

    const [task, setTask] =
        useState(null);

    const user = JSON.parse(
        localStorage.getItem("user")
    );

    useEffect(() => {
        fetchTask();
    }, []);

    const fetchTask = async () => {
        try {

            const res =
                await getTaskByID(id);

            setTask(
                res.data.data
            );

        } catch (error) {
            console.log(error);
        }
    };

    const handleDelete =
        async () => {

            const confirmDelete =
                window.confirm(
                    "Delete this task?"
                );

            if (!confirmDelete)
                return;

            try {

                await deleteTask(id);

                alert(
                    "Task deleted successfully"
                );

                navigate(
                    "/"
                );

            } catch (error) {

                alert(
                    error.response?.data
                        ?.msg ||
                        "Delete failed"
                );

            }
        };

    const handleStatusUpdate =
        async (status) => {

            try {

                await updateStatus(
                    id,
                    { status }
                );

                setTask({
                    ...task,
                    status
                });

                alert(
                    "Status updated successfully"
                );

            } catch (error) {

                alert(
                    error.response?.data
                        ?.msg ||
                        "Failed to update"
                );

            }
        };

    if (!task) {
        return (
            <div className="loading-screen">
                Loading Task...
            </div>
        );
    }

    return (
        <div className="task-details-container">

            <div className="task-details-card">

                <div className="task-top">

                    <h1 className="task-title">
                        {task.title}
                    </h1>

                    <span
                        className={`task-status ${
                            task.status ===
                            "Completed"
                                ? "status-completed"
                                : task.status ===
                                  "In-Progress"
                                ? "status-progress"
                                : "status-pending"
                        }`}
                    >
                        {task.status}
                    </span>

                </div>

                <div className="section">

                    <h4>
                        Description
                    </h4>

                    <p>
                        {task.description}
                    </p>

                </div>

                <div className="date-grid">

                    <div className="date-card">

                        <h5>
                            Start Date
                        </h5>

                        <p>
                            {task.startDate}
                        </p>

                    </div>

                    <div className="date-card">

                        <h5>
                            End Date
                        </h5>

                        <p>
                            {task.endDate}
                        </p>

                    </div>

                </div>

                <div className="action-section">

                    <h3 className="action-title">
                        Actions
                    </h3>

                    {user.role ===
                        "admin" ? (

                        <div className="admin-actions">

                            <button
                                className="edit-task-btn"
                                onClick={() =>
                                    navigate(
                                        `/update-task/${id}`
                                    )
                                }
                            >
                                Edit Task
                            </button>

                            <button
                                className="delete-task-btn"
                                onClick={
                                    handleDelete
                                }
                            >
                                Delete Task
                            </button>

                            <button
                                className="back-btn"
                                onClick={() =>
                                    navigate(
                                        "/dashboard"
                                    )
                                }
                            >
                                Back
                            </button>

                        </div>

                    ) : (

                        <select
                            className="status-select"
                            value={
                                task.status
                            }
                            onChange={(
                                e
                            ) =>
                                handleStatusUpdate(
                                    e.target
                                        .value
                                )
                            }
                        >
                            <option value="Pending">
                                Pending
                            </option>

                            <option value="In-Progress">
                                In-Progress
                            </option>

                            <option value="Completed">
                                Completed
                            </option>

                        </select>

                    )}

                </div>

            </div>

        </div>
    );
};

export default TaskDetails;