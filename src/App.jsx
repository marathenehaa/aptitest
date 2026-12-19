
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Dashboard from './pages/Dashboard';
import Categories from './pages/Categories';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';
import TestInstructions from './pages/TestInstructions';
import Test from './pages/Test';
import Result from './pages/Result';

const App = () => {

    return (
        <>

            {/* Header */}
            <Header />

            {/* Application Routes */}
            <Routes>

                {/* Home Page */}
                <Route
                    path="/"
                    element={<Home />}
                />

                {/* Dashboard Page */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                {/* Categories Page */}
                <Route
                    path="/categories"
                    element={<Categories />}
                />

                {/* Login Page */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Register Page */}
                <Route
                    path="/register"
                    element={<Register />}
                />

                {/* Profile Page */}
                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                {/* Test Instructions Page */}
                <Route
                    path="/test-instructions/:id"
                    element={
                        <ProtectedRoute>
                            <TestInstructions />
                        </ProtectedRoute>
                    }
                />

                {/* Start Test Page */}
                <Route
                    path="/start-test/:id"
                    element={
                        <ProtectedRoute>
                            <Test />
                        </ProtectedRoute>
                    }
                />

                {/* Result Page */}
                <Route
                    path="/result"
                    element={
                        <ProtectedRoute>
                            <Result />
                        </ProtectedRoute>
                    }
                />

                {/* Page Not Found */}
                <Route
                    path="*"
                    element={
                        <div className="container text-center py-5">
                            <h1>404</h1>
                            <h4>Page Not Found</h4>
                            <p>The page you are looking for does not exist.</p>
                            <a href="/" className="btn btn-primary">
                                Back to Home
                            </a>
                        </div>
                    }
                />

            </Routes>

            {/* Footer */}
            <Footer />

        </>
    );
};

export default App;
