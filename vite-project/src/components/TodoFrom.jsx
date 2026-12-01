
import { useState } from "react";

function TodoForm({ onAdd }) {
    const [text, setText] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!text.trim()) return;

        onAdd(text.trim());

        setText("");
    };

    return (
        <form onSubmit={handleSubmit}>
            <input
                type="text"
                placeholder="Enter a todo..."
                value={text}
                onChange={(e) => setText(e.target.value)}
            />

            <button type="submit">
                Add Todo
            </button>
        </form>
    );
}

export default TodoForm;
