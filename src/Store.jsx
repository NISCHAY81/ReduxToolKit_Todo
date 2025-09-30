
import { configureStore, createSlice } from '@reduxjs/toolkit';

const initialState = { 
  task: [] 
};

const taskSlice = createSlice({
  name: "task",
  initialState,
  reducers: {
    addTask(state, action) {
      state.task.push(action.payload);
    },
    deleteTask(state, action) {
      state.task = state.task.filter(
        (currTask, index) => index !== action.payload
      );
    },
  }
});

// ✅ Export actions
export const { addTask, deleteTask } = taskSlice.actions;

// ✅ Configure store
export const store = configureStore({
  reducer: {
    taskReducer: taskSlice.reducer   // ✅ now it works
  }
});
