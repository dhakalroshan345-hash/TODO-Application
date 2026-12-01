
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import API from "../api/todoapi";
import TodoList from "../components/TodoList";
import TodoStats from "../components/TodoStats";

function TodoListPage({ todos, dispatch, onToggle, onEdit, onDelete }) {
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [retryCount, setRetryCount] = useState(0);

    // Fetch todos when the page opens.
    useEffect(() => {
        const fetchTodos = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await API.get("/");

                dispatch({
                    type: "SET_TODOS",
                    payload: response.data.data,
                });
            } catch (error) {
                console.error("Error fetching todos:", error);

                setError(
                    error.response?.data?.message ||
                    error.message ||
                    "Failed to fetch todos"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchTodos();
    }, [dispatch, retryCount]);

    return (
        <div className="app">
            <h1>My Todo List</h1>

            <Link to="/">Back to Home</Link>

            {loading ? (
                <p>Loading todos...</p>
            ) : error ? (
                <div>
                    <h2>Something went wrong!</h2>
                    <p>{error}</p>
                    <button onClick={() => setRetryCount(count => count + 1)}>
                        Try Again
                    </button>
                </div>
            ) : (
                <>
                    <TodoStats todos={todos} />
                    <TodoList
                        todos={todos}
                        onToggle={onToggle}
                        onEdit={onEdit}
                        onDelete={onDelete}
                    />
                </>
            )}
        </div>
    );
}

export default TodoListPage;
