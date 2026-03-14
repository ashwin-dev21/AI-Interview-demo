import { createContext, useState, useContext } from 'react';
import axios from 'axios';

const InterviewContext = createContext();

export const InterviewProvider = ({ children }) => {
  const [currentRole, setCurrentRole] = useState('');
  const [questions, setQuestions] = useState([]);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [interviewId, setInterviewId] = useState(null);
  const [feedback, setFeedback] = useState('');
  const [isFinished, setIsFinished] = useState(false);

  const startInterview = async (role) => {
    setCurrentRole(role);
    try {
      const res = await axios.post('http://localhost:5000/api/ai/generate', { role });
      setQuestions(res.data.questions);
      setInterviewId(res.data.interviewId);
    } catch (err) {
      console.error(err);
    }
  };

  const submitAnswer = (answer) => {
    const newAnswers = [...answers, answer];
    setAnswers(newAnswers);
    
    if (currentQuestionIndex < questions.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      finishInterview(newAnswers);
    }
  };

  const finishInterview = async (finalAnswers) => {
    try {
      const res = await axios.post('http://localhost:5000/api/ai/analyze', {
        interviewId,
        answers: finalAnswers
      });
      setFeedback(res.data.feedback);
      setIsFinished(true);
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <InterviewContext.Provider value={{
      currentRole,
      questions,
      currentQuestionIndex,
      answers,
      interviewId,
      feedback,
      isFinished,
      startInterview,
      submitAnswer,
      resetInterview: () => {
        setIsFinished(false);
        setAnswers([]);
        setCurrentQuestionIndex(0);
        setFeedback('');
      }
    }}>
      {children}
    </InterviewContext.Provider>
  );
};

export const useInterview = () => useContext(InterviewContext);