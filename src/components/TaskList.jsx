import React, { useEffect, useState } from "react";
import {
    getAllTasks,
    searchTasks,
    filterTasks
} from "../../services/taskApi";

import "./TaskList.css";
import { useNavigate } from "react-router-dom";

const TaskList = () => {
    const [tasks, setTasks] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("");

    const navigate = useNavigate();

    const fetchTasks = async () => {
        try {
            const res = await getAllTasks();
            setTasks(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleSearch = async () => {
        try {
            if (!searchTerm.trim()) {
                fetchTasks();
                return;
            }

            const res = await searchTasks(searchTerm);

            setTasks(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleFilter = async () => {
        try {
            if (!statusFilter) {
                fetchTasks();
                return;
            }

            const res = await filterTasks(statusFilter);

            setTasks(res.data.data);
        } catch (error) {
            console.log(error);
        }
    };

    const handleReset = async () => {
        await fetchTasks();
        setSearchTerm("");
        setStatusFilter("");
    };

    useEffect(() => {
        fetchTasks();
    }, []);

    const filteredTasks = tasks.filter((task) => {
        const matchTitle = task.title
            .toLowerCase()
            .includes(searchTerm.toLowerCase());

        const matchStatus =
            statusFilter === ""
                ? true
                : task.status === statusFilter;

        return matchTitle && matchStatus;
    });

    return (
        <div className="task-container">

            <div className="task-header">

                <div className="header-left">
                    <h1>Task Dashboard</h1>
                    <p>Manage your tasks efficiently</p>
                </div>

                <div className="header-controls">

                    <div className="search-box">
                        <input
                            type="text"
                            placeholder="Search by title..."
                            value={searchTerm}
                            onChange={(e) =>
                                setSearchTerm(e.target.value)
                            }
                        />

                        <button onClick={handleSearch}>
                            Search
                        </button>
                    </div>

                    <div className="filter-box">
                        <select
                            value={statusFilter}
                            onChange={(e) =>
                                setStatusFilter(e.target.value)
                            }
                        >
                            <option value="">
                                All Status
                            </option>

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

                        <button onClick={handleFilter}>
                            Filter
                        </button>

                        <button
                            className="reset-btn"
                            onClick={handleReset}
                        >
                            Reset
                        </button>
                    </div>

                    <button
                        className="create-task-btn"
                        onClick={() =>
                            navigate("/create")
                        }
                    >
                        + Create Task
                    </button>

                </div>

            </div>

            <div className="task-grid">

                {filteredTasks.length > 0 ? (

                    tasks.map((task) => (

                        <div
                            className="task-card"
                            key={task.id}
                            onClick={() =>
                                navigate(`/task/${task.id}`)
                            }
                            style={{
                                cursor: "pointer"
                            }}
                        >

                            <div className="task-card-header">

                                <h3>
                                    {task.title}
                                </h3>

                                <span
                                    className={`status-badge ${
                                        task.status ===
                                        "Completed"
                                            ? "completed"
                                            : task.status ===
                                              "In-Progress"
                                            ? "progress"
                                            : "pending"
                                    }`}
                                >
                                    {task.status}
                                </span>

                            </div>

                            <p className="task-description">
                                {task.description}
                            </p>

                            <div className="task-dates">

                                <div>
                                    <span>Start</span>

                                    <p>
                                        {task.startDate}
                                    </p>
                                </div>

                                <div>
                                    <span>End</span>

                                    <p>
                                        {task.endDate}
                                    </p>
                                </div>

                            </div>

                        </div>

                    ))

                ) : (

                    <div className="no-tasks">

                        <h2>
                            No Tasks Found
                        </h2>

                        <p>
                            Try changing the search
                            term or status filter.
                        </p>

                    </div>

                )}

            </div>

        </div>
    );
};

export default TaskList;