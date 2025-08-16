import React from 'react';

const LearningPath = ({ path }) => {
    if (!path || path.length === 0) {
        return <p className="text-yellow-400">Could not generate a learning path at this time.</p>;
    }

    return (
        // **FIXED**: Added mx-auto for robust horizontal centering
        <div className="w-full max-w-2xl mx-auto text-left">
            <h2 className="text-3xl font-bold text-cyan-400 mb-6 text-center">Your Personalized Learning Path</h2>
            <div className="relative border-l-2 border-cyan-500 ml-4">
                {path.map((item, index) => (
                    <div key={index} className="mb-8 ml-8">
                        <div className="absolute -left-4 bg-cyan-500 rounded-full h-8 w-8 flex items-center justify-center text-white font-bold">
                            {item.step}
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-1">{item.title}</h3>
                        <p className="text-gray-300">{item.description}</p>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default LearningPath;
