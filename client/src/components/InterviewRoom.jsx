import { useInterview } from '../context/InterviewContext';
import { useState } from 'react';

const InterviewRoom = () => {
  const { 
    questions, 
    currentQuestionIndex, 
    submitAnswer, 
    feedback, 
    isFinished, 
    startInterview, 
    resetInterview 
  } = useInterview();

  const [input, setInput] = useState('');

  const handleStart = (role) => {
    startInterview(role);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!input.trim()) return;
    submitAnswer(input);
    setInput('');
  };

  if (!questions.length && !isFinished) {
    return (
      <div className="role-selection">
        <h2>Select Your Role</h2>
        <button onClick={() => handleStart('React Developer')}>React Developer</button>
        <button onClick={() => handleStart('Node Developer')}>Node Developer</button>
      </div>
    );
  }

  if (isFinished) {
    return (
      <div className="result-screen">
        <h2>Interview Complete!</h2>
        <div className="feedback-box">
          <h3>AI Feedback:</h3>
          <p>{feedback}</p>
        </div>
        <button onClick={resetInterview}>Start New Interview</button>
      </div>
    );
  }

  return (
    <div className="interview-screen">
      <h3>Question {currentQuestionIndex + 1} of {questions.length}</h3>
      <h2>{questions[currentQuestionIndex]}</h2>
      
      <form onSubmit={handleSubmit}>
        <textarea 
          value={input} 
          onChange={(e) => setInput(e.target.value)} 
          placeholder="Type your answer here..." 
          rows="5"
        />
        <button type="submit">Submit Answer</button>
      </form>
    </div>
  );
};

export default InterviewRoom;