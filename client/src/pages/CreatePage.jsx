import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/CreatePage.css";

const CreatePage = () => {
  const navigate = useNavigate();
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const handleOptionChange = (index, value) => {
    const updated = [...options];
    updated[index] = value;
    setOptions(updated);
  };

  const addOptions = () => {
    if (options.length < 6) {
      setOptions([...options, ""]);
    }
  };

  const removeOptions = (index) => {
    if (options.length > 2) {
      const updated = [...options];
      updated.splice(index, 1);
      setOptions(updated);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError(null);
    setSubmitting(true);

    const trimmedQuestion = question.trim();
    const validOptions = options
      .map((opt) => opt.trim())
      .filter((value) => value.length > 0);

    if (!trimmedQuestion) {
      setError("Question is required");
      setSubmitting(false);
      return;
    }

    if (validOptions.length < 2) {
      setError("At least 2 options are required");
      setSubmitting(false);
      return;
    }

    if (options.length > 6) {
      setError("Maximum 6 options are allowed");
      setSubmitting(false);
      return;
    }

    try {
      const response = await fetch("http://localhost:5000/api/polls", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: trimmedQuestion,
          options: validOptions,
        }),
      });

      const data = await response.json();
      if (response.ok) {
        navigate(`/poll/${data._id}`);
        console.log("Poll created successfully");
      } else {
        setError(data.message);
      }
    } catch (submitError) {
      setError("Unable to create poll right now.");
      setSubmitting(false);
    }
  };

  return (
    <div>
      <div className="create-container">
        <div className="create-wrapper">
          <div className="create-header">
            <h1 className="create-title">Create Poll</h1>
            <p className="create-subtitle">
              Ask a question and let the crowd decide
            </p>
          </div>
          <form className="create-form" onSubmit={handleSubmit} noValidate>
            <div className="form-group">
              <label htmlFor="question" className="form-label">
                Question
              </label>
              <input
                type="text"
                id="question"
                className="form-input"
                placeholder="eg. What is the best programing language?"
                value={question}
                onChange={(e) => setQuestion(e.target.value)}
                maxLength={200}
                required
              />
              <span className="char-count">{question.length}/200</span>
            </div>
            <div className="form-group">
              <label htmlFor="question" className="form-label">
                Options
              </label>
              <div className="options-list">
                {options.map((option, index) => (
                  <div key={index} className="option-input-row">
                    <span className="option-number">{index + 1}</span>

                    <input
                      type="text"
                      className="form-input option-input"
                      placeholder={`Option ${index + 1}`}
                      value={option}
                      onChange={(e) =>
                        handleOptionChange(index, e.target.value)
                      }
                      maxLength={100}
                    />

                    {options.length > 2 && (
                      <button
                        type="button"
                        className="remove-option-btn"
                        onClick={() => removeOptions(index)}
                        aria-label={`Remove option ${index + 1}`}
                      >
                        ✕
                      </button>
                    )}
                  </div>
                ))}
              </div>
              {options.length < 6 && (
                <button
                  type="button"
                  className="add-option-btn"
                  onClick={addOptions}
                  aria-label="Add option"
                >
                  + Add Option
                  <span className="option-count-hint">
                    ({options.length}/6)
                  </span>
                </button>
              )}
            </div>
            {error && (
              <div className="form-error" role="alert">
                {error}
              </div>
            )}
            <button type="submit" className="create-btn" disabled={submitting}>
              {submitting ? (
                <>
                  <span className="btn-spinner"></span>
                  Creating Poll...
                </>
              ) : (
                "Launch Poll"
              )}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default CreatePage;
