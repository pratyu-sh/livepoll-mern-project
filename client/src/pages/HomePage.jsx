import React, { useEffect, useState } from "react";
import "../styles/HomePage.css";
import PollCard from "../components/pollCard.jsx";
const HomePage = () => {
  const [polls, setPolls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchPolls = async () => {
      try {
        const response = await fetch("http://localhost:5000/api/polls");
        if (!response.ok) {
          throw new Error("Network response was not ok");
        }
        const data = await response.json();
        setPolls(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };
    fetchPolls();
  }, []);

  if (loading) {
  return (
    <div className="home-container">
      <div className="loading-state">
        <div className="spinner"></div>
        <p>Loading polls...</p>
      </div>
    </div>
  );
}

if (error) {
  return (
    <div className="home-container">
      <div className="error-state">
        <span className="error-icon">⚠️</span>
        <p>{error}</p>
      </div>
    </div>
  );
}

  return (
    <div className="home-container">
      <div className="home-hero">
        <h1 className="home-title">
          Real-Time <span className="accent">Polls</span>
        </h1>

        <p className="home-subtitle">
          Vote on live polls and watch results update instantly
        </p>
      </div>

      {polls.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">📊</div>
          <h2>No polls yet</h2>
          <p>Be the first to create a poll!</p>
        </div>
      ) : (
        <div className="polls-grid">
          {polls.map((poll) => (
            <PollCard key={poll._id} poll={poll} />
          ))}
        </div>
      )}
    </div>
  );
};

export default HomePage;
