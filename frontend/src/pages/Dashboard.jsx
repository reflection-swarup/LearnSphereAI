import React, { useState, useEffect } from 'react';
import axios from 'axios';
import Quiz from '../components/Quiz';
import LearningPath from '../components/LearningPath'; // Import the new component

// A simple component for the loading spinner
const Spinner = ({ text = "Loading..." }) => (
    <div className="flex flex-col items-center justify-center">
        <div className="border-4 border-t-4 border-gray-200 border-t-cyan-500 rounded-full w-12 h-12 animate-spin"></div>
        <p className="mt-4 text-white">{text}</p>
    </div>
);

const Dashboard = () => {
    // State for the entire dashboard flow
    const [roles, setRoles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedRole, setSelectedRole] = useState(null);
    const [isGenerating, setIsGenerating] = useState(false);
    const [learningPath, setLearningPath] = useState(null);

    // **FIX**: Add a useEffect to control the page's body background color
    useEffect(() => {
        // Set the background color when the component mounts
        document.body.style.backgroundColor = '#1f2937'; // This is Tailwind's gray-800

        // Return a cleanup function to reset the background when the component unmounts
        return () => {
            document.body.style.backgroundColor = '';
        };
    }, []); // Empty dependency array ensures this runs only once on mount and unmount

    // Fetch roles on component mount
    useEffect(() => {
        const fetchRoles = async () => {
            try {
                const res = await axios.get('http://localhost:5001/api/roles');
                setRoles(res.data);
            } catch (err) {
                setError('Failed to fetch career roles.');
            } finally {
                setLoading(false);
            }
        };
        fetchRoles();
    }, []);

    // This function is called when the quiz is finished
    const handleQuizComplete = async (score, totalQuestions) => {
        setIsGenerating(true); // Show loading spinner for AI
        try {
            const res = await axios.post('http://localhost:5001/api/ai/generate-path', {
                role: selectedRole,
                score,
                totalQuestions
            });
            setLearningPath(res.data); // Set the learning path state
        } catch (err) {
            setError('Failed to generate learning path from AI.');
            console.error(err);
        } finally {
            setIsGenerating(false);
        }
    };
    
    const handleLogout = () => {
        localStorage.removeItem('token');
        window.location.href = '/login';
    };

    // Main render logic
    const renderContent = () => {
        if (loading) return <Spinner />;
        if (error) return <p className="text-red-400 text-lg">{error}</p>;
        
        if (learningPath) {
            return <LearningPath path={learningPath} />;
        }
        
        if (isGenerating) return <Spinner text="AI is generating your path..." />;
        if (selectedRole) return <Quiz role={selectedRole} onQuizComplete={handleQuizComplete} />;

        // Default view: Role selection
        return (
            // **FIXED**: Added max-width and margin-auto for consistent centering
            <div className="w-full max-w-2xl mx-auto bg-gray-700/50 p-8 rounded-xl shadow-lg border border-gray-600">
                <h2 className="text-2xl font-semibold mb-2 text-white">Choose Your Goal</h2>
                <p className="text-gray-400 mb-6">Select the career path you want to pursue.</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {roles.map(role => (
                        <div key={role._id} onClick={() => setSelectedRole(role)} className="p-6 bg-gray-800 rounded-lg border border-gray-700 hover:bg-gray-900 hover:border-cyan-500 cursor-pointer transition-all duration-300 transform hover:scale-105">
                            <h3 className="text-xl font-bold text-cyan-400">{role.name}</h3>
                            <p className="text-gray-400 mt-2">{role.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center text-white">
            <div className="w-full max-w-4xl text-center p-4">
                <h1 className="text-5xl font-bold mb-8">LearnSphere AI</h1>
                
                {renderContent()}

                <button onClick={handleLogout} className="mt-8 px-6 py-3 font-semibold text-white bg-red-600 rounded-lg hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-800 focus:ring-red-500 transition-transform transform hover:scale-105">
                    Logout
                </button>
            </div>
        </div>
    );
};

export default Dashboard;
