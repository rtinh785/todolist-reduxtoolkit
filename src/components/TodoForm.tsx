import { useDispatch } from "react-redux";
import {
  addTodo,
  setNewText,
  setEditing,
  OnEdit,
} from "../features/todo/todoSlice";
import { useSelector } from "react-redux";
import type { RootState } from "../store";

interface TodoFormProps {
  text: string;
  setText: React.Dispatch<React.SetStateAction<string>>;
}

const TodoForm = ({ text, setText }: TodoFormProps) => {
  const editingId = useSelector((state: RootState) => state.todo.editing);
  const newText = useSelector((state: RootState) => state.todo.newText);
  const dispatch = useDispatch();

  const handleAdd = () => {
    if (!text.trim()) return;
    dispatch(addTodo(text));
    setText("");
  };

  const saveEdit = () => {
    if (editingId === null) return;
    dispatch(OnEdit({ editingId, newText }));
    dispatch(setNewText(""));
    dispatch(setEditing());
  };

  return (
    <>
      <form className="flex gap-2 mb-4">
        <input
          className="flex-1 border rounded px-3 py-2 outline-none focus:ring-2 focus:ring-blue-400"
          type="text"
          placeholder="Nhập công việc..."
          value={editingId ? newText : text}
          onChange={(e) =>
            editingId
              ? dispatch(setNewText(e.target.value))
              : setText(e.target.value)
          }
        />

        {editingId ? (
          <>
            <button
              type="button"
              onClick={saveEdit}
              className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600"
            >
              Sửa
            </button>

            <button
              type="button"
              onClick={() => dispatch(setEditing())}
              className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
            >
              Huỷ
            </button>
          </>
        ) : (
          <button
            className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
            type="button"
            onClick={handleAdd}
          >
            Thêm
          </button>
        )}
      </form>
    </>
  );
};

export default TodoForm;
