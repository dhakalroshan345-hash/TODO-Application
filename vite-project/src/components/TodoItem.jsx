
function TodoItem({ todo, onToggle, onDelete }) {
  return (
    <div>
      <span
        style={{
          textDecoration: todo.completed
            ? "line-through"
            : "none",
        }}
      >
        {todo.text}
      </span>

      <button onClick={() => onToggle(todo.id)}>
        {todo.completed ? "Undo" : "Done"}
      </button>

      <button onClick={() => onDelete(todo.id)}>
        Delete
      </button>
    </div>
  );
}

export default TodoItem;
