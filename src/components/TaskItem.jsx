function TaskItem({ task, onToggleTask }) {
  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        padding: "10px",
        borderBottom: "1px solid #eee",
        backgroundColor: task.completed ? "#f8f9fa" : "white",
      }}
    >
      <div>
        <span
          style={{
            textDecoration: task.completed ? "line-through" : "none",
            color: task.completed ? "#6c757d" : "#212529",
            fontWeight: "bold",
            marginRight: "10px",
          }}
        >
          {task.text}
        </span>
        <span
          style={{
            fontSize: "12px",
            padding: "2px 6px",
            backgroundColor: "#e2e3e5",
            borderRadius: "4px",
            marginRight: "10px",
          }}
        >
          {task.category}
        </span>
        <span style={{ fontSize: "11px", color: "#999" }}>
          {task.createdAt}
        </span>
      </div>
      <button
        onClick={() => onToggleTask(task.id)}
        style={{
          background: "none",
          border: "none",
          fontSize: "20px",
          cursor: "pointer",
        }}
      >
        {task.completed ? "✓" : "⭕"}
      </button>
    </div>
  );
}

export default TaskItem;
