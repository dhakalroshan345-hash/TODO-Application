
function TodoStats({ todos }) {
    const total = todos.length;

    const completed = todos.filter(
        (todo) => todo.completed
    ).length;

    const remaining = total - completed;

    return (
        <div className="todo-stats">
            <p>Total: {total}</p>
            <p>Completed: {completed}</p>
            <p>Remaining: {remaining}</p>
        </div>
    );
}

export default TodoStats;
