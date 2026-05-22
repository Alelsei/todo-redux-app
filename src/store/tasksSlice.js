import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  items: JSON.parse(localStorage.getItem("my_tasks")) || [
    {
      id: 1,
      text: "Сдать лабораторную по React",
      completed: false,
      category: "Учёба",
      createdAt: "22.05.2026, 10:00",
    },
    {
      id: 2,
      text: "Купить продукты",
      completed: true,
      category: "Личное",
      createdAt: "22.05.2026, 09:15",
    },
  ],
};

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {
    addTask: (state, action) => {
      state.items.push(action.payload);
      localStorage.setItem("my_tasks", JSON.stringify(state.items));
    },
    toggleTask: (state, action) => {
      const task = state.items.find((t) => t.id === action.payload);
      if (task) {
        task.completed = !task.completed;
      }
      localStorage.setItem("my_tasks", JSON.stringify(state.items));
    },
    deleteTask: (state, action) => {
      state.items = state.items.filter((t) => t.id !== action.payload);
      localStorage.setItem("my_tasks", JSON.stringify(state.items));
    },
  },
});

export const { addTask, toggleTask, deleteTask } = tasksSlice.actions;

export const selectAllTasks = (state) => state.tasks.items;
export const selectActiveTasks = (state) =>
  state.tasks.items.filter((t) => !t.completed);
export const selectCompletedTasks = (state) =>
  state.tasks.items.filter((t) => t.completed);

// Экспортируем редьюсер
export default tasksSlice.reducer;
