

export default function FavoriteNotes({ notes = [] }) {
  const favoriteNotes = notes.filter((note) => note.favorite);

  return (
    <div>

      {/* Header */}
      <div className="mb-5">
        <h2 className="text-xl font-semibold text-gray-700">
          My Favorites
        </h2>
        <p className="text-sm text-gray-400">
          {favoriteNotes.length} Saved
        </p>
      </div>

      {/* Empty */}
      {favoriteNotes.length === 0 ? (
        <div className="bg-gray-50 border border-dashed border-gray-300 rounded-xl py-10 text-center text-gray-500">
          ⭐ No favorite notes found
        </div>
      ) : (
        <div className="space-y-4">

          {favoriteNotes.map((note) => (
            <div
              key={note.id}
              style={{ backgroundColor: note.theme }}
              className="rounded-xl p-4 border border-gray-200 shadow-sm"
            >
              <div className="flex items-center justify-between mb-2">

                <h3 className="font-semibold text-lg text-gray-800">
                  {note.title || "Untitled"}
                </h3>

                <span className="text-yellow-500 text-lg">
                  ★
                </span>

              </div>

              <p className="text-gray-700 mb-3">
                {note.content}
              </p>

              <div className="flex justify-between items-center text-sm">

                <span className="bg-white/70 px-3 py-1 rounded-full">
                  {note.category || "General"}
                </span>

                <span className="text-gray-600">
                  {new Date(note.updatedAt).toLocaleDateString()}
                </span>

              </div>
            </div>
          ))}

        </div>
      )}

    </div>
  );
}