const mongoose = require('mongoose');

const InterviewSchema = new mongoose.Schema({
  role: { type: String, required: true },
  questions: [{ type: String }],
  userAnswers: [{ type: String }],
  aiFeedback: { type: String },
  createdAt: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Interview', InterviewSchema);