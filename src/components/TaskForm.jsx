import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store/tasksSlice";

function TaskForm() {
  const [text, setText] = useState("");
  const [category, setCategory] = useState("Учёба");
  const dispatch = useDispatch();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTask = {
      id: Date.now(),
      text: text,
      completed: false,
      category: category,
      createdAt: new Date().toLocaleString(),
    };

    dispatch(addTask(newTask));
    setText("");
  };

  return (
    <form
      onSubmit={handleSubmit}
      style={{ display: "flex", gap: "10px", marginBottom: "20px" }}
    >
      <input
        type="text"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Что нужно сделать?"
        style={{
          flex: 1,
          padding: "8px",
          borderRadius: "4px",
          border: "1px solid #ccc",
        }}
      />
      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
        style={{ padding: "8px", borderRadius: "4px" }}
      >
        <option value="Учёба">Учёба</option>
        <option value="Личное">Личное</option>
        <option value="Работа">Работа</option>
      </select>
      <button
        type="submit"
        style={{
          padding: "8px 16px",
          backgroundColor: "#28a745",
          color: "white",
          border: "none",
          borderRadius: "4px",
          cursor: "pointer",
        }}
      >
        Добавить
      </button>
    </form>
  );
}

export default TaskForm;
