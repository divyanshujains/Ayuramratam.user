import React, { useState } from 'react';
import { Link } from 'react-router-dom';

const Aiquiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState([]);
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    {
      id: 1,
      question: "Do you often feel any of the following symptoms?",
      type: "multiple",
      options: [
        "Constipation / Indigestion",
        "Acidity / Bloating", 
        "Joint pain / Stiffness",
        "Headache / Migraine",
        "Fatigue / Weakness",
        "Skin problems",
        "None of the above"
      ]
    },
    {
      id: 2,
      question: "How would you describe your energy levels during the day?",
      type: "single",
      options: ["High", "Moderate", "Low"]
    },
    {
      id: 3,
      question: "Do you face any chronic illnesses (like diabetes, blood pressure, asthma, arthritis, etc.)?",
      type: "single",
      options: ["Yes", "No"]
    },
    {
      id: 4,
      question: "Have you undergone Panchakarma therapy before?",
      type: "single",
      options: ["Yes", "No"]
    },
    {
      id: 5,
      question: "What do you expect from Panchakarma treatment?",
      type: "multiple",
      options: [
        "Detoxification",
        "Weight management",
        "Stress relief", 
        "Pain management",
        "Improved digestion",
        "Better sleep",
        "Overall wellness"
      ]
    }
  ];

  const handleAnswerSelect = (questionId, answer, isMultiple = false) => {
    const newAnswers = [...answers];
    const existingAnswerIndex = newAnswers.findIndex(a => a.questionId === questionId);

    if (isMultiple) {
      if (existingAnswerIndex !== -1) {
        // If answer exists, toggle the selection
        const currentAnswers = newAnswers[existingAnswerIndex].answers;
        if (currentAnswers.includes(answer)) {
          newAnswers[existingAnswerIndex].answers = currentAnswers.filter(a => a !== answer);
        } else {
          newAnswers[existingAnswerIndex].answers = [...currentAnswers, answer];
        }
      } else {
        // Create new answer entry
        newAnswers.push({
          questionId,
          question: questions[currentQuestion].question,
          answers: [answer]
        });
      }
    } else {
      // Single answer
      if (existingAnswerIndex !== -1) {
        newAnswers[existingAnswerIndex].answers = [answer];
      } else {
        newAnswers.push({
          questionId,
          question: questions[currentQuestion].question,
          answers: [answer]
        });
      }
    }

    setAnswers(newAnswers);
  };

  const getCurrentAnswers = () => {
    const currentAnswer = answers.find(a => a.questionId === questions[currentQuestion].id);
    return currentAnswer ? currentAnswer.answers : [];
  };

  const nextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      // Quiz completed
      console.log('Quiz Completed! All Answers:', answers);
      setIsCompleted(true);
    }
  };

  const prevQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  };

  const isAnswered = () => {
    const currentAnswers = getCurrentAnswers();
    return currentAnswers.length > 0;
  };

  if (isCompleted) {
    return (
      <div className="flex justify-center items-center min-h-screen bg-green-50 p-4">
        <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-md text-center">
          <div className="mb-6">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <svg className="w-10 h-10 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7"></path>
              </svg>
            </div>
            <h2 className="text-3xl font-bold text-green-700 mb-2">Quiz Completed!</h2>
            <p className="text-gray-600">Thank you for completing the Panchakarma assessment.</p>
          </div>
          
          <div className="space-y-4">
            <Link
              to="/"
              className="block w-full py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-green-700 transition-all shadow-md"
            >
            procced to payment
            </Link>
            
          </div>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const currentAnswers = getCurrentAnswers();

  return (
    <div className="flex justify-center items-center min-h-screen bg-green-50 p-4">
      <div className="bg-white p-8 rounded-3xl shadow-xl w-full max-w-2xl">
        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between items-center mb-2">
            <span className="text-sm font-medium text-green-700">Question {currentQuestion + 1} of {questions.length}</span>
            <span className="text-sm text-gray-500">{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-2">
            <div 
              className="bg-green-600 h-2 rounded-full transition-all duration-300" 
              style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
            ></div>
          </div>
        </div>

        {/* Question */}
        <div className="mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">
            {currentQ.question}
          </h2>

          {/* Options */}
          <div className="space-y-3">
            {currentQ.options.map((option, index) => {
              const isSelected = currentAnswers.includes(option);
              return (
                <button
                  key={index}
                  onClick={() => handleAnswerSelect(currentQ.id, option, currentQ.type === 'multiple')}
                  className={`w-full p-4 text-left rounded-xl border-2 transition-all ${
                    isSelected
                      ? 'border-green-500 bg-green-50 text-green-700'
                      : 'border-gray-200 hover:border-green-300 hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center">
                    <div className={`w-5 h-5 rounded-full border-2 mr-3 flex items-center justify-center ${
                      isSelected ? 'border-green-500 bg-green-500' : 'border-gray-300'
                    }`}>
                      {isSelected && (
                        <div className="w-2 h-2 bg-white rounded-full"></div>
                      )}
                    </div>
                    <span className="font-medium">{option}</span>
                  </div>
                </button>
              );
            })}
          </div>

          {currentQ.type === 'multiple' && (
            <p className="text-sm text-gray-500 mt-3">
              💡 You can select multiple options
            </p>
          )}
        </div>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          {currentQuestion > 0 && (
            <button
              onClick={prevQuestion}
              className="flex-1 py-3 border border-gray-300 text-gray-700 font-semibold rounded-xl hover:bg-gray-50 transition-all shadow-sm"
            >
              ← Previous
            </button>
          )}
          
          <button
            onClick={nextQuestion}
            disabled={!isAnswered()}
            className={`flex-1 py-3 font-bold rounded-xl transition-all shadow-md ${
              isAnswered()
                ? 'bg-green-600 text-white hover:bg-green-700'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            {currentQuestion === questions.length - 1 ? 'Quiz completed' : 'Next →'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default Aiquiz;