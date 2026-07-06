

import axios from "axios";
import { useState } from "react";

export default function EditNote({
  notes,
  setNotes,
  selectedNote,
  setSelectedNote,
}) {
  const [title, setTitle] = useState(selectedNote.title);
  const [content, setContent] = useState(selectedNote.content);
  const [category, setCategory] = useState(selectedNote.category);
  const [theme, setTheme] = useState(selectedNote.theme);
  const [error, setError] = useState("");

  async function updateNote() {
    if (title.trim() === "") {
      setError("Title is required");
      return;
    }

    if (title.length > 100) {
      setError("Maximum 100 characters allowed");
      return;
    }

    if (content.trim() === "") {
      setError("Content is required");
      return;
    }

    try {
      const updatedNote = {
        ...selectedNote,
        title,
        content,
        category,
        theme,
        updatedAt: new Date().toISOString(),
      };

      await axios.put(
        `http://localhost:3000/notes/${selectedNote.id}`,
        updatedNote
      );

      const res = await axios.get("http://localhost:3000/notes");
      setNotes(res.data);
      setSelectedNote(null);
    } catch (err) {
      console.error(err);
      setError("Unable to update note");
    }
  }

  const colors = [
    { name: "red", class: "bg-red-400" },
    { name: "green", class: "bg-green-400" },
    { name: "yellow", class: "bg-yellow-400" },
    { name: "blue", class: "bg-blue-400" },
  ];

  return (
    <div className="fixed inset-0 bg-gray-900/40 flex items-center justify-center p-5">

      <div className="w-full max-w-lg bg-white rounded-2xl shadow-xl p-6">

        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-semibold text-gray-700">
            Update Note
          </h2>

          <button
            onClick={() => setSelectedNote(null)}
            className="text-gray-500 hover:text-red-500 text-xl"
          >
            ✕
          </button>
        </div>

        <div className="space-y-5">

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Title
            </label>

            <input
              type="text"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError("");
              }}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            <p className="text-xs text-gray-400 text-right mt-1">
              {title.length}/100
            </p>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Content
            </label>

            <textarea
              value={content}
              onChange={(e) => {
                setContent(e.target.value);
                setError("");
              }}
              rows={5}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 resize-none focus:ring-2 focus:ring-indigo-400 outline-none"
            />

            {error && (
              <p className="text-red-500 text-sm mt-2">
                {error}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-1">
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-indigo-400 outline-none"
            >
              <option value="">Choose Category</option>
              <option value="Study">Study</option>
              <option value="Work">Work</option>
              <option value="Personal">Personal</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-600 mb-2">
              Theme
            </label>

            <div className="flex gap-3">
              {colors.map((item) => (
                <button
                  key={item.name}
                  type="button"
                  onClick={() => setTheme(item.name)}
                  className={`w-9 h-9 rounded-lg border-2 ${item.class} ${
                    theme === item.name
                      ? "border-black"
                      : "border-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex justify-between pt-4">
            <button
              onClick={() => setSelectedNote(null)}
              className="px-5 py-2 border border-gray-300 rounded-lg hover:bg-gray-100"
            >
              Close
            </button>

            <button
              onClick={updateNote}
              className="px-6 py-2 bg-indigo-500 text-white rounded-lg hover:bg-indigo-600"
            >
              Save Changes
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}