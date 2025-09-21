import { configureStore, createSlice } from "@reduxjs/toolkit";


const defaultColumns = { "To Do": [], "In Progress": [], Done: [] };


const loadState = () => {
  try {
    const serialized = localStorage.getItem("kanban-state");
    if (!serialized) return undefined;

    const parsed = JSON.parse(serialized);

 
    parsed.tasks = { ...defaultColumns, ...(parsed.tasks || {}) };
    parsed.filter = parsed.filter || { category: "All" };

    return parsed;
  } catch {
    return undefined;
  }
};

// Save state to localStorage
const saveState = (state) => {
  try {
    localStorage.setItem("kanban-state", JSON.stringify(state));
  } catch (err) {
    console.log(err);
  }
};


const defaultState = {
  tasks: defaultColumns,
  filter: { category: "All" },
};

const initialState = loadState() || defaultState;

const kanbanSlice = createSlice({
  name: "kanban",
  initialState,
  reducers: {
    addTask: (state, action) => {
      const { column, task } = action.payload;
      if (!state.tasks[column]) state.tasks[column] = [];
      state.tasks[column].push(task);
    },
    moveTask: (state, action) => {
      const { sourceCol, destCol, sourceIdx, destIdx } = action.payload;
      if (!state.tasks[sourceCol]) state.tasks[sourceCol] = [];
      if (!state.tasks[destCol]) state.tasks[destCol] = [];
      const [moved] = state.tasks[sourceCol].splice(sourceIdx, 1);
      state.tasks[destCol].splice(destIdx, 0, moved);
    },
    setFilter: (state, action) => {
      state.filter = action.payload || { category: "All" };
    },
  },
});

export const { addTask, moveTask, setFilter } = kanbanSlice.actions;

export const store = configureStore({
  reducer: { kanban: kanbanSlice.reducer },
});

store.subscribe(() => saveState(store.getState()));
