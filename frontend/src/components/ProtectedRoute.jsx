import React from 'react';
import { Navigate } from 'react-router-dom';

// This component is a wrapper around our routes.
// It checks if a user is authenticated before rendering the component for that route.
const ProtectedRoute = ({ children }) => {
    // Check for the token in local storage
    const token = localStorage.getItem('token');

    // If a token exists, the user is considered authenticated.
    // We render the 'children' components (e.g., the Dashboard).
    if (token) {
        return children;
    }

    // If no token is found, redirect the user to the login page.
    // The 'replace' prop is used to replace the current entry in the history stack,
    // so the user can't click the "back" button to get back to the protected route.
    return <Navigate to="/login" replace />;
};

export default ProtectedRoute;
