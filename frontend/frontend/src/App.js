import React, { useEffect, useState } from "react";

function App() {
  const [mood, setMood] = useState("");
  const [note, setNote] = useState("");
  const [current, setCurrent] = useState({});

  const fetchMood = () => {
    fetch("http://localhost:5000/api/mood")
      .then(res => res.json())
      .then(data => setCurrent(data));
  };

  useEffect(() => {
    fetchMood();
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();

    fetch("http://localhost:5000/api/mood", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ mood, note })
    })
    .then(() => {
      fetchMood();
      setMood("");
      setNote("");
    });
  };

  return (
    <div style={styles.container}>
      <h1>🌈 MoodSync</h1>
      <p>Track your daily mood</p>

      <div style={styles.card}>
        <h2>Today's Mood</h2>
        <h3>{current.mood}</h3>
        <p>{current.note}</p>
      </div>

      <form onSubmit={handleSubmit} style={styles.form}>
        <select 
          value={mood}
          onChange={(e) => setMood(e.target.value)}
          required
        >
          <option value="">Select Mood</option>
          <option>Happy 😄</option>
          <option>Sad 😢</option>
          <option>Motivated 🔥</option>
          <option>Stressed 😓</option>
        </select>

        <input
          type="text"
          placeholder="Write a short note..."
          value={note}
          onChange={(e) => setNote(e.target.value)}
          required
        />

        <button type="submit">Update Mood</button>
      </form>
    </div>
  );
}

const styles = {
  container: {
    textAlign: "center",
    marginTop: "60px",
    fontFamily: "Arial"
  },
  card: {
    margin: "20px auto",
    padding: "20px",
    width: "300px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    borderRadius: "10px"
  },
  form: {
    marginTop: "20px"
  }
};

export default App;


