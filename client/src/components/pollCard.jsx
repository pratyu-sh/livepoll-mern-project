import React from "react";
import "../styles/HomePage.css";
import { useNavigate } from "react-router-dom";

const PollCard = ({ poll }) => {
  const navigate = useNavigate();

  const topOption = poll.options && poll.options.length>0
     ?poll.options.reduce((max,opt)=>
      (opt.votes>max.votes ? opt : max), poll.options[0])
     : null;
     
  const createdDate = poll.createdAt
    ? new Date(poll.createdAt).toLocaleDateString()
    : "Just now";

  return (
    <div
      className="poll-card"
      onClick={() => {
        navigate(`/poll/${poll._id}`);
      }}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === "Enter" && navigate(`poll/${poll._id}`)}
      aria-label={`View Poll : ${poll.question}`}
    >
      <div className="poll-card-header">
        <span className="poll-card-badge">LIVE</span>

        <span className="poll-card-date">{createdDate}</span>
      </div>

      <h3 className="poll-card-question">{poll.question}</h3>

      <div className="poll-card-footer">
        <div className="poll-card-stats">
          <span className="poll-stat">
            <span className="poll-stat-value">{poll.totalVotes}</span>
            <span className="poll-stat-label">votes</span>
          </span>

          <span className="poll-stat">
            <span className="poll-stat-value">{poll.options.length}</span>
            <span className="poll-stat-label">options</span>
          </span>
        </div>
      </div>
    </div>
  );
};

export default PollCard;
