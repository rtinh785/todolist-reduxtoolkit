import { useState } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { useSelector } from "react-redux";
import type { RootState } from "./store";



function App() {
  const [text, setText] = useState("");
  const todos = useSelector((state: RootState) => state.todo.todos);

  const todosNotDone = todos.filter((prev) => !prev.done);
  const todosDone = todos.filter((prev) => prev.done);

  return (
    <div className="max-w-md mx-auto mt-10 p-4 bg-white shadow rounded">
      <h1 className="text-2xl font-bold mb-4 text-center">Todo List 📝</h1>
      <TodoForm text={text} setText={setText} />
      <TodoList unfinished={true} todos={todosNotDone} />
      <TodoList unfinished={false} todos={todosDone} />
    </div>
  );
}

export default App;
