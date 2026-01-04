import { createStore } from 'zustand'

type Task = {
  text: string
  id: number
}

type TaskStore = {
  tasks: Task[]
  addTask: (text: string) => void
}

export const taskStore = createStore<TaskStore>((set, get) => ({
  tasks: [],
  addTask: (text: string) => {
    const { tasks } = get()
    set({
      tasks: [...tasks, { text, id: tasks.length + 1 }]
    })
  }
}))
// export const taskStore =

// taskStore.getState();
// taskStore.getInitialState();
// taskStore.setState({ tasks: [] });
// taskStore.subscribe((state, prevState) => console.log(state.tasks));

// const countStore = createStore<number>(() => 0);
