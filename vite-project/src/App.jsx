
import { useReducer } from "react";
import { Routes, Route, useNavigate } from "react-router-dom";

import {
    todoReducer,
    initialState,
} from "./todoReducer";

import API from "./api/todoapi";

import TodoForm from "./components/TodoFrom";
import TodoListPage from "./pages/TodoListPage";

function App() {
    const [todos, dispatch] = useReducer(
        todoReducer,
        initialState
    );

    const navigate = useNavigate();

    // Add todo
    const handleAdd = async (text) => {
        try {
            const response = await API.post("/", {
                title: text,
            });

            dispatch({
                type: "ADD_TODO",
                payload: response.data.data,
            });

            // Navigate after successful addition.
            navigate("/todos");

        } catch (error) {
            console.error(
                "Error adding todo:",
                error.response?.data?.message || error.message
            );
        }
    };

    // Toggle todo completion
    const handleToggle = async (id) => {
        try {
            const todo = todos.find(
                (item) => item._id === id
            );

            if (!todo) return;

            const response = await API.patch(`/${id}`, {
                completed: !todo.completed,
            });

            dispatch({
                type: "TOGGLE_TODO",
                payload: response.data.data,
            });

        } catch (error) {
            console.error("Error updating todo:", error);
        }
    };

    // Edit todo
    const handleEdit = async (id, newTitle) => {
        try {
            const response = await API.patch(`/${id}`, {
                title: newTitle,
            });

            dispatch({
                type: "EDIT_TODO",
                payload: response.data.data,
            });

        } catch (error) {
            console.error("Error editing todo:", error);
        }
    };

    // Delete todo
    const handleDelete = async (id) => {
        try {
            await API.delete(`/${id}`);

            dispatch({
                type: "DELETE_TODO",
                payload: id,
            });

        } catch (error) {
            console.error("Error deleting todo:", error);
        }
    };

    return (
        <Routes>
            
            <Route
                path="/"
                element={
                    <div className="app">
                        <h1>My Todo App</h1>

                        <TodoForm onAdd={handleAdd} />
                    </div>
                }
            />

            {/* Todo list page */}
            <Route
                path="/todos"
                element={
                    <TodoListPage
                        todos={todos}
                        dispatch={dispatch}
                        onToggle={handleToggle}
                        onEdit={handleEdit}
                        onDelete={handleDelete}
                    />
                }
            />
        </Routes>
    );
}

export default App;
