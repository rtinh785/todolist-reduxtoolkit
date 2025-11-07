import { createSlice } from "@reduxjs/toolkit";

import type { PayloadAction } from "@reduxjs/toolkit";
import type { Todo } from "../../@types/ToDo";

interface TodoState {
  todos: Todo[];
  editing: number | null;
  newText: string;
}
const initialState: TodoState = {
  todos: [],
  editing: null,
  newText: "",
};

const todoSlice = createSlice({
  name: "todo",
  initialState,
  reducers: {
    addTodo: (state, action: PayloadAction<string>) => {
      const newToDo: Todo = {
        id: Date.now(),
        text: action.payload,
        done: false,
      };
      state.todos.push(newToDo);
    },

    removeTodo: (state, action: PayloadAction<number>) => {
      state.todos = state.todos.filter(
        (todo: Todo) => todo.id !== action.payload
      );
    },

    toggleTodo: (state, action: PayloadAction<number>) => {
      const todo = state.todos.find((todo: Todo) => todo.id === action.payload);
      if (todo) todo.done = !todo.done;
    },

    startEditing: (
      state,
      action: PayloadAction<{ id: number; newText: string }>
    ) => {
      state.editing = action.payload.id;
      state.newText = action.payload.newText;
    },

    setNewText: (state, action: PayloadAction<string>) => {
      state.newText = action.payload;
    },

    setEditing: (state) => {
      state.editing = null;
    },

    OnEdit: (state, action: PayloadAction<{ editingId: number; newText: string }>) => {
      state.todos = state.todos.filter((todo: Todo) =>
        todo.id === action.payload.editingId
          ? (todo.text = action.payload.newText)
          : todo
      );
    },
  },
});
export const {
  addTodo,
  removeTodo,
  toggleTodo,
  startEditing,
  setNewText,
  setEditing,
  OnEdit,
} = todoSlice.actions;
export default todoSlice.reducer;
