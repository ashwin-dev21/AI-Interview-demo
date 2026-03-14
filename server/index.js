require('dotenv').config();
const express = require('express');
const cors = require('cors');

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// API Routes
app.post('/api/ai/generate', (req, res) => {
  const { role } = req.body;
  
  const questions = {
    'React Developer': [
      "Explain the Virtual DOM and how it works.",
      "What is the difference between State and Props?",
      "How do you handle side effects in React?"
    ],
    'Node Developer': [
      "Explain the Event Loop in Node.js.",
      "What is Middleware?",
      "How do you handle asynchronous operations?"
    ]
  };
  
  res.json({ 
    success: true, 
    interviewId: 'mock123', 
    questions: questions[role] || ["Tell me about yourself."] 
  });
});

app.post('/api/ai/analyze', (req, res) => {
  res.json({ 
    success: true, 
    feedback: "Great job! You explained the concepts clearly. Try to be more concise next time." 
  });
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`🚀 Backend Server: http://localhost:${PORT}`);
  console.log(`✅ API ready!`);
});