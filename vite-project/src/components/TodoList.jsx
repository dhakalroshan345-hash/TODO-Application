
import { useState } from "react";

function TodoList({ todos, onToggle, onEdit, onDelete }) {
    const [editingId, setEditingId] = useState(null);
    const [editText, setEditText] = useState("");

    const handleEditClick = (todo) => {
        setEditingId(todo._id);
        setEditText(todo.title);
    };

    const handleSave = async (id) => {
        if (!editText.trim()) return;

        await onEdit(id, editText.trim());

        setEditingId(null);
        setEditText("");
    };

    const handleCancel = () => {
        setEditingId(null);
        setEditText("");
    };

    return (
        <div className="todo-list">
            {todos.map((todo) => (
                <div className="todo-item" key={todo._id}>
                    {editingId === todo._id ? (
                        <>
                            <input
                                type="text"
                                value={editText}
                                onChange={(e) =>
                                    setEditText(e.target.value)
                                }
                            />

                            <button
                                onClick={() => handleSave(todo._id)}
                            >
                                Save
                            </button>

                            <button onClick={handleCancel}>
                                Cancel
                            </button>
                        </>
                    ) : (
                        <>
                            <span
                                onClick={() => onToggle(todo._id)}
                                style={{
                                    textDecoration: todo.completed
                                        ? "line-through"
                                        : "none",
                                    cursor: "pointer",
                                }}
                            >
                                {todo.title}
                            </span>

                            <button
                                onClick={() => handleEditClick(todo)}
                            >
                                Edit
                            </button>

                            <button
                                onClick={() => onDelete(todo._id)}
                            >
                                Delete
                            </button>
                        </>
                    )}
                </div>
            ))}
        </div>
    );
}

export default TodoList;
