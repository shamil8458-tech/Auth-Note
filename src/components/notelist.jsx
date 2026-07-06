

import axios from "axios";
import { useState } from "react";

export default function NotesList({
  notes,
  setNotes,
  setSelectedNote,
}) {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("");
  const [selectedNotes, setSelectedNotes] = useState([]);

  async function toggleFav(id) {
    try {
      const note = notes.find((n) => n.id === id);

      await axios.patch(`http://localhost:3000/notes/${id}`, {
        favorite: !note.favorite,
        updatedAt: new Date().toISOString(),
      });

      const res = await axios.get("http://localhost:3000/notes");
      setNotes(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  function toggleSelect(id) {
    if (selectedNotes.includes(id)) {
      setSelectedNotes(selectedNotes.filter((noteId) => noteId !== id));
    } else {
      setSelectedNotes([...selectedNotes, id]);
    }
  }

  async function deleteSelectedNotes() {
    try {
      await Promise.all(
        selectedNotes.map((id) =>
          axios.delete(`http://localhost:3000/notes/${id}`)
        )
      );

      const res = await axios.get("http://localhost:3000/notes");
      setNotes(res.data);
      setSelectedNotes([]);
    } catch (error) {
      console.error(error);
    }
  }

  const filteredNotes = notes.filter(
    (note) =>
      note.title.toLowerCase().includes(search.toLowerCase()) ||
      note.content.toLowerCase().includes(search.toLowerCase())
  );

  const sortedNotes = [...filteredNotes].sort((a, b) => {
    if (sortBy === "title") {
      return a.title.localeCompare(b.title);
    }

    if (sortBy === "date") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    if (sortBy === "color") {
      return a.theme.localeCompare(b.theme);
    }

    return 0;
  });

  return (
    <div className="space-y-6">

      {/* Search & Sort */}
      <div className="flex flex-col md:flex-row gap-3">

        <input
          type="text"
          placeholder="Search notes..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="flex-1 border border-gray-300 rounded-lg px-4 py-2 outline-none focus:ring-2 focus:ring-indigo-400"
        />

        <select
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          className="border border-gray-300 rounded-lg px-4 py-2"
        >
          <option value="">Sort By</option>
          <option value="title">Title</option>
          <option value="date">Newest</option>
          <option value="color">Color</option>
        </select>

        {selectedNotes.length > 0 && (
          <button
            onClick={deleteSelectedNotes}
            className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg"
          >
            Delete
          </button>
        )}
      </div>

      {/* Empty State */}
      {sortedNotes.length === 0 ? (
        <div className="border border-dashed border-gray-300 rounded-xl py-12 text-center text-gray-500">
          No notes found.
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">

          {sortedNotes.map((note) => (
            <div
              key={note.id}
              style={{ backgroundColor: note.theme }}
              className="rounded-xl border border-gray-200 shadow-sm p-5"
            >

              <div className="flex justify-between items-start">

                <div>
                  <h2 className="text-lg font-semibold">
                    {note.title || "Untitled"}
                  </h2>

                  {note.category && (
                    <span className="inline-block mt-2 bg-white px-3 py-1 rounded-full text-xs">
                      {note.category}
                    </span>
                  )}
                </div>

                <input
                  type="checkbox"
                  checked={selectedNotes.includes(note.id)}
                  onChange={() => toggleSelect(note.id)}
                />

              </div>

              <p className="mt-4 text-gray-700 break-words">
                {note.content}
              </p>

              <div className="flex gap-2 mt-5">

                <button
                  onClick={() => toggleFav(note.id)}
                  className="px-3 py-1 rounded-lg bg-yellow-100 hover:bg-yellow-200"
                >
                  {note.favorite ? "★" : "☆"}
                </button>

                <button
                  onClick={() => setSelectedNote(note)}
                  className="px-3 py-1 rounded-lg bg-indigo-500 hover:bg-indigo-600 text-white"
                >
                  Edit
                </button>

              </div>

              <div className="mt-5 border-t pt-3 text-xs text-gray-600">
                <p>
                  Created: {new Date(note.createdAt).toLocaleDateString()}
                </p>

                <p>
                  Updated: {new Date(note.updatedAt).toLocaleDateString()}
                </p>
              </div>

            </div>
          ))}

        </div>
      )}

    </div>
  );
}