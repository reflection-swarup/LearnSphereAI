import React, { useState, useEffect } from 'react';
import axios from 'axios';

// A simple component for the loading spinner
const Spinner = () => (
    <div className="border-4 border-t-4 border-gray-200 border-t-cyan-500 rounded-full w-12 h-12 animate-spin"></div>
);

const Quiz = ({ role, onQuizComplete }) => {
    const [questions, setQuestions] = useState([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [score, setScore] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedOption, setSelectedOption] = useState(null);

    useEffect(() => {
        const fetchQuestions = async () => {
            try {
                const res = await axios.get(`http://localhost:5001/api/quiz/${role._id}`);
                setQuestions(res.data);
            } catch (err) {
                setError('Failed to fetch quiz questions.');
                console.error(err);
            } finally {
                setLoading(false);
            }
        };
        fetchQuestions();
    }, [role._id]);

    const handleOptionSelect = (option) => {
        setSelectedOption(option);
        if (option.isCorrect) {
            setScore(score + 1);
        }
    };

    const handleNextQuestion = () => {
        setSelectedOption(null); // Reset selection for the next question
        const nextIndex = currentQuestionIndex + 1;
        if (nextIndex < questions.length) {
            setCurrentQuestionIndex(nextIndex);
        } else {
            // Quiz is over
            onQuizComplete(score, questions.length);
        }
    };

    if (loading) return <Spinner />;
    if (error) return <p className="text-red-400 text-lg">{error}</p>;
    if (questions.length === 0) return <p className="text-yellow-400">No questions available for this role yet.</p>;

    const currentQuestion = questions[currentQuestionIndex];

    return (
        // **FIXED**: Added mx-auto for robust horizontal centering
        <div className="w-full max-w-2xl mx-auto bg-gray-700/50 p-8 rounded-xl shadow-lg border border-gray-600">
            <h2 className="text-2xl font-bold text-white mb-2">Quiz: {role.name}</h2>
            <p className="text-gray-400 mb-6">Question {currentQuestionIndex + 1} of {questions.length}</p>

            <div className="mb-6">
                <h3 className="text-xl text-cyan-400">{currentQuestion.text}</h3>
            </div>

            <div className="space-y-4">
                {currentQuestion.options.map((option, index) => (
                    <button
                        key={index}
                        onClick={() => handleOptionSelect(option)}
                        disabled={!!selectedOption}
                        className={`w-full text-left p-4 rounded-lg border transition-all duration-200
                            ${!selectedOption ? 'bg-gray-800 border-gray-700 hover:bg-gray-900 hover:border-cyan-500' : ''}
                            ${selectedOption && option.isCorrect ? 'bg-green-500/50 border-green-500' : ''}
                            ${selectedOption && !option.isCorrect && selectedOption.text === option.text ? 'bg-red-500/50 border-red-500' : ''}
                            ${selectedOption ? 'cursor-not-allowed' : 'cursor-pointer'}`}
                    >
                        {option.text}
                    </button>
                ))}
            </div>

            {selectedOption && (
                 <button
                    onClick={handleNextQuestion}
                    className="mt-8 w-full py-3 font-semibold text-white bg-cyan-600 rounded-lg hover:bg-cyan-700"
                >
                    {currentQuestionIndex + 1 < questions.length ? 'Next Question' : 'Finish Quiz'}
                </button>
            )}
        </div>
    );
};

export default Quiz;
