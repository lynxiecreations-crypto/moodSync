import { useState, useEffect } from "react";

function App() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [moods, setMoods] = useState([]);

  const API_URL = "http://localhost:5000";

  // Fetch all moods
  const fetchMoods = async () => {
    try {
      const res = await fetch(`${API_URL}/moods`);
      const data = await res.json();
      setMoods(data.data);
    } catch (error) {
      console.error("Error fetching moods:", error);
    }
  };

  useEffect(() => {
    fetchMoods();
  }, []);

  // Submit mood
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!mood || !note) return alert("Please fill all fields");

    try {
      await fetch(`${API_URL}/mood`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mood, note }),
      });

      setMood("");
      setNote("");
      fetchMoods();
    } catch (error) {
      console.error("Error saving mood:", error);
    }
  };

  return (
    <div style={{ padding: "30px", fontFamily: "Arial" }}>
      <h1>MoodSync 🧠</h1>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Your mood..."
          value={mood}
          onChange={(e) => setMood(e.target.value)}
        />
        <br /><br />
        <textarea
          placeholder="Write your note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
        />
        <br /><br />
        <button type="submit">Save Mood</button>
      </form>

      <hr />

      <h2>Saved Moods</h2>
      {moods.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <strong>{item.mood}</strong>
          <p>{item.note}</p>
        </div>
      ))}
    </div>
  );
}

export default App;
