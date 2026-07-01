
import { BrowserRouter,Routes,Route } from "react-router-dom";
import TaskList from "./components/TaskList";
import CreateTask from "./components/CreateTask";
import EditTask from "./components/EditTask";
import Login from "./pages/Login";
import Register from "./pages/Register";
import TaskDetails from "./components/TaskDetails";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminRoute from "./components/AdminRoute";


function App() {
    return (
        <BrowserRouter>
            <Routes>

                <Route path="/" element={
                    <ProtectedRoute><TaskList /></ProtectedRoute>} />
                <Route path="/create" element={<AdminRoute>
                            <CreateTask />
                        </AdminRoute>}/>
                <Route path="/update-task/:ID" element={<AdminRoute>
                            <EditTask />
                        </AdminRoute>}/>
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />}/>
                <Route path="/task/:id" element={<ProtectedRoute>
                            <TaskDetails />
                        </ProtectedRoute>}/>
            </Routes>
        </BrowserRouter>
    );
}

export default App;