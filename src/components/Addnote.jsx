



import { useState } from "react";
import axios from "axios";

export default function Addnote({ setNotes }) {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");
  const [theme, setTheme] = useState("white");
  const [category, setCategory] = useState("");
  const [error, setError] = useState("");

  async function addNote(e) {
    e.preventDefault();

    if (!title.trim()) {
      setError("Title is required");
      return;
    }

    if (title.length > 100) {
      setError("Maximum 100 characters allowed");
      return;
    }

    if (!content.trim()) {
      setError("Content cannot be empty");
      return;
    }

    try {
      const newNote = {
        title,
        content,
        category,
        theme,
        favorite: false,
        archived: false,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      };

      await axios.post("http://localhost:3000/notes", newNote);

      const res = await axios.get("http://localhost:3000/notes");
      setNotes(res.data);

      setTitle("");
      setContent("");
      setCategory("");
      setTheme("white");
      setError("");
    } catch (err) {
      console.error(err);
      setError("Unable to save note");
    }
  }

  return (
    <form onSubmit={addNote} className="space-y-5">

      <h2 className="text-2xl font-bold text-gray-700">
        Create Note
      </h2>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Title
        </label>

        <input
          type="text"
          placeholder="Enter note title"
          value={title}
          onChange={(e) => {
            setTitle(e.target.value);
            setError("");
          }}
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <p className="text-xs text-gray-400 mt-1 text-right">
          {title.length}/100
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-1">
          Description
        </label>

        <textarea
          value={content}
          placeholder="Write something..."
          onChange={(e) => {
            setContent(e.target.value);
            setError("");
          }}
          className="w-full h-32 rounded-lg border border-gray-300 bg-white px-4 py-2 resize-none focus:outline-none focus:ring-2 focus:ring-indigo-400"
        />

        {error && (
          <p className="text-sm text-red-500 mt-2">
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
          className="w-full rounded-lg border border-gray-300 bg-white px-4 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <option value="">Choose Category</option>
          <option value="Study">Study</option>
          <option value="Work">Work</option>
          <option value="Personal">Personal</option>
        </select>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-600 mb-2">
          Select Color
        </label>

        <div className="flex gap-3">
          {[
            "red",
            "green",
            "yellow",
            "blue",
          ].map((color) => (
            <button
              key={color}
              type="button"
              onClick={() => setTheme(color)}
              className={`w-9 h-9 rounded-md border-2 ${
                theme === color
                  ? "border-black"
                  : "border-gray-300"
              } bg-${color}-400`}
            ></button>
          ))}
        </div>
      </div>

      <button
        type="submit"
        className="w-full rounded-lg bg-indigo-500 py-3 text-white font-semibold hover:bg-indigo-600 transition"
      >
        Add Note
      </button>
    </form>
  );
}