import { useState } from "react";
import { createStore } from "./createStore";

type Task = {
  text: string;
  id: number;
};

type TaskStore = {
  tasks: Task[];
  counter: number;
  addTask: (text: string) => void;
  setCounter: (count: number) => void;
};

const taskStore = createStore<TaskStore>((set, get) => ({
  tasks: [],
  counter: 0,
  addTask: (text: string) => {
    const { tasks, counter } = get();
    const newTask = { text, id: counter + 1 };
    set({
      tasks: [...tasks, newTask],
      counter: counter + 1,
    });
  },
  setCounter: (count: number) => set({ counter: count }),
}));

export default function App() {
  const [input, setInput] = useState("");
  const tasks = taskStore.use((state) => state.tasks);
  const addTask = taskStore.use((state) => state.addTask);

  const handleAdd = () => {
    if (input.trim()) {
      addTask(input.trim());
      setInput("");
    }
  };

  return (
    <div style={{ padding: 20, fontFamily: "sans-serif" }}>
      <h1>📝 ToDo List</h1>
      <div style={{ display: "flex", gap: 10 }}>
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Add a task..."
        />
        <button onClick={handleAdd}>Add</button>
      </div>

      <ul>
        {tasks.map((task) => (
          <li key={task.id}>
            #{task.id}: {task.text}
          </li>
        ))}
      </ul>
    </div>
  );
}
