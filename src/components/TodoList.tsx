import type { Todo } from "../@types/ToDo";
import { useDispatch } from "react-redux";
import {
  removeTodo,
  toggleTodo,
  startEditing,
} from "../features/todo/todoSlice";

interface TodoListProps {
  unfinished: boolean;
  todos: Todo[];
}

const TodoList = ({ unfinished, todos }: TodoListProps) => {
  const dispatch = useDispatch();

  const onToggle = (id: number) => {
    dispatch(toggleTodo(id));
  };

  const onDelete = (id: number) => {
    dispatch(removeTodo(id));
  };

  const onStartEditing = (id: number, newText: string) => {
    dispatch(startEditing({ id, newText }));
  };

  return (
    <>
      <h2 className="mt-[5px] mb-[5px]">
        {unfinished ? "Chưa hoàn thành" : "Hoàn thành"}
      </h2>
      <ul className="space-y-2">
        {todos.map((todo) => (
          <li
            className="flex justify-between items-center p-3 border rounded hover:bg-gray-50 transition"
            key={todo.id}
          >
            <label className="flex items-center gap-2">
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => onToggle(todo.id)}
                className="size-4 cursor-pointer"
              />
              <span
                className={`${todo.done ? "line-through text-gray-400" : ""}`}
              >
                {todo.text}
              </span>
            </label>
            <div>
              <button
                className="text-green-500 hover:text-green-700 font-medium "
                onClick={() => onStartEditing(todo.id, todo.text)}
              >
                Sửa
              </button>
              <button
                className="text-red-500 hover:text-red-700 font-medium ml-2.5 "
                onClick={() => onDelete(todo.id)}
              >
                Xoá
              </button>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
};

export default TodoList;
