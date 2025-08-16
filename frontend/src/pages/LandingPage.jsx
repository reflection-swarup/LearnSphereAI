import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';

const LandingPage = () => {
    // Control the body background color
    useEffect(() => {
        document.body.style.backgroundColor = '#111827'; // gray-900
        return () => {
            document.body.style.backgroundColor = '';
        };
    }, []);

    return (
        <div className="text-white">
            {/* Navbar */}
            <nav className="bg-gray-900/80 backdrop-blur-md fixed w-full z-20 top-0 start-0 border-b border-gray-600">
                <div className="max-w-screen-xl flex flex-wrap items-center justify-between mx-auto p-4">
                    <Link to="/" className="flex items-center space-x-3 rtl:space-x-reverse">
                        {/* **FIXED**: Added an icon for a more professional look */}
                        <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-cyan-400" viewBox="0 0 20 20" fill="currentColor">
                            <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.429A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                        </svg>
                        {/* **FIXED**: Added gradient text for a stylish effect */}
                        <span className="self-center text-2xl font-semibold whitespace-nowrap bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 to-blue-500">
                            LearnSphere AI
                        </span>
                    </Link>
                    <div className="flex md:order-2 space-x-3 md:space-x-0 rtl:space-x-reverse">
                        <Link to="/login" className="text-white bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:outline-none focus:ring-cyan-300 font-medium rounded-lg text-sm px-4 py-2 text-center">
                            Get Started
                        </Link>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="bg-gray-900 pt-24">
                <div className="py-8 px-4 mx-auto max-w-screen-xl text-center lg:py-16">
                    <h1 className="mb-4 text-4xl font-extrabold tracking-tight leading-none text-white md:text-5xl lg:text-6xl">Chart Your Course with AI-Powered Learning Paths</h1>
                    <p className="mb-8 text-lg font-normal text-gray-400 lg:text-xl sm:px-16 lg:px-48">Stop guessing what to learn next. LearnSphere AI analyzes your skills and goals to generate a personalized, step-by-step roadmap to your dream tech career.</p>
                    <div className="flex flex-col space-y-4 sm:flex-row sm:justify-center sm:space-y-0">
                        <Link to="/register" className="inline-flex justify-center items-center py-3 px-5 text-base font-medium text-center text-white rounded-lg bg-cyan-600 hover:bg-cyan-700 focus:ring-4 focus:ring-cyan-300">
                            Create Your Path
                            <svg className="w-3.5 h-3.5 ms-2 rtl:rotate-180" aria-hidden="true" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 14 10">
                                <path stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M1 5h12m0 0L9 1m4 4L9 9"/>
                            </svg>
                        </Link>
                    </div>
                </div>
            </section>

            {/* How It Works Section */}
            <section className="bg-gray-900">
                <div className="py-8 px-4 mx-auto max-w-screen-xl lg:py-16">
                    <h2 className="mb-8 text-3xl font-extrabold tracking-tight text-center text-white lg:text-4xl">How It Works</h2>
                    <div className="grid md:grid-cols-3 gap-8">
                        {/* Step 1 */}
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
                            <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-cyan-900 lg:h-12 lg:w-12">
                                <span className="font-bold text-xl text-cyan-300">1</span>
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-white">Choose Your Goal</h3>
                            <p className="text-gray-400">Select your desired career path, whether it's Frontend, Backend, Data Science, or DevOps.</p>
                        </div>
                        {/* Step 2 */}
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
                            <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-cyan-900 lg:h-12 lg:w-12">
                                <span className="font-bold text-xl text-cyan-300">2</span>
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-white">Take a Quick Quiz</h3>
                            <p className="text-gray-400">Answer a few simple questions to help our AI understand your current knowledge level.</p>
                        </div>
                        {/* Step 3 */}
                        <div className="bg-gray-800 border border-gray-700 rounded-lg p-8">
                            <div className="flex justify-center items-center mb-4 w-10 h-10 rounded-full bg-cyan-900 lg:h-12 lg:w-12">
                                <span className="font-bold text-xl text-cyan-300">3</span>
                            </div>
                            <h3 className="mb-2 text-xl font-bold text-white">Get Your Path</h3>
                            <p className="text-gray-400">Receive a personalized, step-by-step learning roadmap, generated just for you.</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="p-4 bg-gray-900 md:p-8 lg:p-10">
                <div className="mx-auto max-w-screen-xl text-center">
                    <p className="text-gray-400">© 2024 LearnSphere AI™. All Rights Reserved.</p>
                </div>
            </footer>
        </div>
    );
};

export default LandingPage;
