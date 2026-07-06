

import { useState, useEffect } from "react";
import axios from "axios";
import Addnote from "./components/Addnote";
import Favnote from "./components/favnotes";
import Notelist from "./components/notelist";
import EditNote from "./components/editnote";

function App() {
  const [notes, setNotes] = useState([]);
  const [selectedNote, setSelectedNote] = useState(null);

  useEffect(() => {
    fetchNotes();
  }, []);

  async function fetchNotes() {
    try {
      const res = await axios.get("http://localhost:3000/notes");
      setNotes(res.data);
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-8 px-5">
      <div className="max-w-7xl mx-auto">

        {/* Heading */}
        <h1 className="text-3xl font-bold text-center text-gray-700 mb-8">
          Notes Manager
        </h1>

        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* Add Note */}
          <div className="bg-white rounded-xl shadow-md p-5">
            <Addnote notes={notes} setNotes={setNotes} />
          </div>

          {/* Favourite Notes */}
          <div className="bg-white rounded-xl shadow-md p-5">
            <Favnote notes={notes} />
          </div>

        </div>

        {/* Bottom Section */}
        <div className="bg-white rounded-xl shadow-md p-5 mt-6">
          <Notelist
            notes={notes}
            setNotes={setNotes}
            setSelectedNote={setSelectedNote}
          />
        </div>

      </div>

      {/* Edit Note */}
      {selectedNote && (
        <EditNote
          selectedNote={selectedNote}
          notes={notes}
          setNotes={setNotes}
          setSelectedNote={setSelectedNote}
        />
      )}
    </div>
  );
}

export default App;