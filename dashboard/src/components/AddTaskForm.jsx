import { useState } from "react";
import { useDispatch } from "react-redux";
import { addTask } from "../store";

export default function AddTaskForm({ column, onClose }) {
  const dispatch = useDispatch();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState("Low");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    const newTask = {
      id: Date.now().toString(),
      title: title.trim(),
      description: description.trim(),
      priority,
    };

    dispatch(addTask({ column, task: newTask }));

    setTitle("");
    setDescription("");
    setPriority("Low");
    onClose();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white rounded-xl shadow p-4 mb-3"
    >
      <input
        type="text"
        placeholder="Task title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="w-full border p-2 rounded mb-2"
        required
      />
      <textarea
        placeholder="Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      />
      <select
        value={priority}
        onChange={(e) => setPriority(e.target.value)}
        className="w-full border p-2 rounded mb-2"
      >
        <option>Low</option>
        <option>Medium</option>
        <option>High</option>
      </select>
      <div className="flex justify-end gap-2">
        <button
          type="button"
          onClick={onClose}
          className="px-3 py-1 rounded border"
        >
          Cancel
        </button>
        <button
          type="submit"
          className="px-3 py-1 rounded bg-purple-600 text-white"
        >
          Add
        </button>
      </div>
    </form>
  );
}
