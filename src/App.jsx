import { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import {
  toggleTask,
  deleteTask,
  selectAllTasks,
  selectActiveTasks,
  selectCompletedTasks,
} from "./store/tasksSlice";
import TaskForm from "./components/TaskForm";
import TaskItem from "./components/TaskItem";

function App() {
  const dispatch = useDispatch();

  const allTasks = useSelector(selectAllTasks);
  const activeTasksList = useSelector(selectActiveTasks);
  const completedTasksList = useSelector(selectCompletedTasks);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedFilter, setSelectedFilter] = useState("Все");

  const handleToggleTask = (id) => {
    dispatch(toggleTask(id));
  };

  const handleDeleteTask = (id) => {
    dispatch(deleteTask(id));
  };

  const filteredTasks = allTasks.filter((task) => {
    const matchesSearch = task.text
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedFilter === "Все" || task.category === selectedFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div
      style={{
        maxWidth: "600px",
        margin: "30px auto",
        padding: "20px",
        fontFamily: "Arial, sans-serif",
        border: "1px solid #ddd",
        borderRadius: "8px",
        boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", color: "#00c52e" }}>
        📋 Менеджер задач (Redux)
      </h2>

      {/* Блок статистики на базе готовых списков из селекторов */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-around",
          backgroundColor: "#f1f3f5",
          padding: "10px",
          borderRadius: "6px",
          marginBottom: "20px",
          fontSize: "14px",
        }}
      >
        <div>
          Всего: <strong>{allTasks.length}</strong>
        </div>
        <div>
          Активных:{" "}
          <strong style={{ color: "#dc3545" }}>{activeTasksList.length}</strong>
        </div>
        <div>
          Выполненных:{" "}
          <strong style={{ color: "#28a745" }}>
            {completedTasksList.length}
          </strong>
        </div>
      </div>

      <TaskForm />

      <div style={{ display: "flex", gap: "10px", marginBottom: "15px" }}>
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="🔍 Поиск по тексту..."
          style={{
            flex: 1,
            padding: "6px 10px",
            borderRadius: "4px",
            border: "1px solid #ccc",
          }}
        />
        <select
          value={selectedFilter}
          onChange={(e) => setSelectedFilter(e.target.value)}
          style={{ padding: "6px", borderRadius: "4px" }}
        >
          <option value="Все">Все теги</option>
          <option value="Учёба">Учёба</option>
          <option value="Личное">Личное</option>
          <option value="Работа">Работа</option>
        </select>
      </div>

      <div
        style={{
          border: "1px solid #eee",
          borderRadius: "4px",
          overflow: "hidden",
        }}
      >
        {filteredTasks.length > 0 ? (
          filteredTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
            />
          ))
        ) : (
          <div style={{ padding: "20px", textAlign: "center", color: "#999" }}>
            Задачи не найдены
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
