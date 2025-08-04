import { create } from "zustand";

type Task = {
  text: string;
  id: number;
};

type TaskStore = {
  tasks: Task[];
  addTask: (text: string) => void;
};

export const useTaskStore = create<TaskStore>((set, get) => ({
  tasks: [],
  addTask: (text: string) => {
    const { tasks } = get();
    set({
      tasks: [...tasks, { text, id: tasks.length + 1 }],
    });
  },
}));
