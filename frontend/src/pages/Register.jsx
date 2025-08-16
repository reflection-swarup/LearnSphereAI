import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

const Register = () => {
    // Control the body background color
    useEffect(() => {
        document.body.style.backgroundColor = '#111827'; // gray-900
        return () => {
            document.body.style.backgroundColor = '';
        };
    }, []);

    // State for form data
    const [formData, setFormData] = useState({
        username: '',
        email: '',
        password: '',
    });

    // State for messages
    const [message, setMessage] = useState('');
    const [isError, setIsError] = useState(false);

    const { username, email, password } = formData;

    const onChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            const registerUrl = 'http://localhost:5001/api/auth/register';
            const res = await axios.post(registerUrl, formData);
            
            setMessage('Registration successful! You can now log in.');
            setIsError(false);
            setFormData({ username: '', email: '', password: '' });
            console.log('Token:', res.data.token);

        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'An error occurred. Please try again.';
            setMessage(errorMsg);
            setIsError(true);
            console.error(err);
        }
    };

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-900 overflow-hidden relative">
            {/* Animated Background */}
            <div className="absolute inset-0 z-0">
                <div className="absolute bg-cyan-600/20 rounded-full w-96 h-96 -top-20 -left-20 animate-pulse"></div>
                <div className="absolute bg-blue-600/20 rounded-full w-96 h-96 -bottom-20 -right-20 animate-pulse delay-1000"></div>
            </div>

            {/* Glassmorphism Form Card */}
            <div className="relative z-10 w-full max-w-md p-8 space-y-6 bg-white/10 backdrop-blur-md rounded-xl shadow-lg border border-gray-200/20 mx-4">
                
                {/* Header */}
                <div className="text-center">
                    <h1 className="text-3xl font-bold text-white">Create Your Account</h1>
                    <p className="text-gray-300 mt-2">Join LearnSphere AI to build your future</p>
                </div>

                {/* Registration Form */}
                <form className="space-y-6" onSubmit={onSubmit}>
                    {/* Username Input */}
                    <div className="relative">
                        <input
                            type="text"
                            name="username"
                            value={username}
                            onChange={onChange}
                            placeholder="Username"
                            required
                            className="w-full px-4 py-3 bg-gray-700/50 text-white border border-gray-500/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />
                    </div>

                    {/* Email Input */}
                    <div className="relative">
                        <input
                            type="email"
                            name="email"
                            value={email}
                            onChange={onChange}
                            placeholder="Email Address"
                            required
                            className="w-full px-4 py-3 bg-gray-700/50 text-white border border-gray-500/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />
                    </div>

                    {/* Password Input */}
                    <div className="relative">
                        <input
                            type="password"
                            name="password"
                            value={password}
                            onChange={onChange}
                            placeholder="Password (min. 6 characters)"
                            minLength="6"
                            required
                            className="w-full px-4 py-3 bg-gray-700/50 text-white border border-gray-500/50 rounded-lg focus:outline-none focus:ring-2 focus:ring-cyan-400"
                        />
                    </div>

                    {/* Submit Button */}
                    <button
                        type="submit"
                        className="w-full py-3 font-semibold text-white bg-cyan-600 rounded-lg hover:bg-cyan-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-gray-900 focus:ring-cyan-500 transition-transform transform hover:scale-105"
                    >
                        Register
                    </button>
                </form>

                {/* Message Display Area */}
                {message && (
                    <p className={`text-center font-medium ${isError ? 'text-red-400' : 'text-green-400'}`}>
                        {message}
                    </p>
                )}

                {/* Login Link */}
                <p className="text-center text-gray-400 text-sm">
                    Already have an account?{' '}
                    <Link to="/login" className="font-medium text-cyan-400 hover:underline">
                        Log in
                    </Link>
                </p>
            </div>
        </div>
    );
};

export default Register;
