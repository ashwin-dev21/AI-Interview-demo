const express = require('express');
const router = express.Router();
const Interview = require('../models/Interview');

// MOCK AI GENERATOR (Replace this with OpenAI for production)
const generateMockQuestions = (role) => {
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
  return questions[role] || ["Tell me about yourself.", "What is your biggest weakness?"];
};

// REAL AI GENERATOR (Uncomment and add API Key to use)
/*
const OpenAI = require('openai');
const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

const generateRealQuestions = async (role) => {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [{ role: "user", content: `Generate 3 hard interview questions for a ${role} role.` }]
  });
  return response.choices[0].message.content.split('\n');
};
*/

router.post('/generate', async (req, res) => {
  const { role } = req.body;

  try {
    // 1. Generate Questions
    // const questions = await generateRealQuestions(role); 
    const questions = generateMockQuestions(role); // Using Mock for demo

    // 2. Save to DB
    const newInterview = new Interview({
      role,
      questions,
      userAnswers: []
    });

    await newInterview.save();

    res.json({ success: true, interviewId: newInterview._id, questions });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

router.post('/analyze', async (req, res) => {
  const { interviewId, answers } = req.body;

  try {
    // 1. Save Answers
    const interview = await Interview.findById(interviewId);
    interview.userAnswers = answers;
    await interview.save();

    // 2. Mock Analysis
    // In a real app, send the Q&A pairs to OpenAI to get feedback
    const feedback = "Great job! You explained the concepts clearly, but try to be more concise in your answers.";

    res.json({ success: true, feedback });
  } catch (err) {
    res.status(500).json({ error: 'Server Error' });
  }
});

module.exports = router;