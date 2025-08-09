import { useEffect, useState } from "react";
import { auth } from "../firebase";
import { signOut } from "firebase/auth";

function TodoApp({ user }) {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState("");

  const localKey = `todo_${user.uid}`;

  useEffect(() => {
    const saved = JSON.parse(localStorage.getItem(localKey));
    if (saved) setTasks(saved);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(localKey, JSON.stringify(tasks));
  }, [tasks]);

  const addTask = () => {
    if (!input.trim()) return;
    setTasks([...tasks, { text: input, done: false }]);
    setInput("");
  };

  const toggle = (i) => {
    const updated = [...tasks];
    updated[i].done = !updated[i].done;
    setTasks(updated);
  };

  const remove = (i) => {
    setTasks(tasks.filter((_, idx) => idx !== i));
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-md">
      <div className="flex justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-700">
          Hello, {user.email.split("@")[0]}
        </h2>
        <button
          onClick={() => signOut(auth)}
          className="text-sm bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
        >
          Logout
        </button>
      </div>

      <div className="flex gap-2 mb-4">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Enter task..."
          className="flex-1 px-4 py-2 rounded border border-gray-300"
        />
        <button
          onClick={addTask}
          className="bg-indigo-500 text-white px-4 py-2 rounded hover:bg-indigo-600"
        >
          Add
        </button>
      </div>

      <ul className="space-y-2">
        {tasks.map((task, i) => (
          <li
            key={i}
            className={`p-3 rounded flex justify-between items-center ${
              task.done ? "bg-gray-200 line-through text-gray-500" : "bg-gray-100"
            }`}
          >
            <span onClick={() => toggle(i)} className="cursor-pointer">
              {task.text}
            </span>
            <button
              onClick={() => remove(i)}
              className="text-sm bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
            >
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default TodoApp;
