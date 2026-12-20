
import React from 'react';
import { Routes, Route } from 'react-router-dom';

// Components
import Header from './components/Header';
import Footer from './components/Footer';
import ProtectedRoute from './components/ProtectedRoute';

// Main Pages
import Home from './pages/Home';
import About from './pages/About';
import Contact from './pages/Contact';
import Categories from './pages/Categories';
import Dashboard from './pages/Dashboard';
import Login from './pages/Login';
import Register from './pages/Register';
import Profile from './pages/Profile';

// Test Pages
import TestInstructions from './pages/TestInstructions';
import Test from './pages/Test';
import Result from './pages/Result';
import Performance from './pages/Performance';

const App = () => {
    return (
        <>
            <Header />

            <Routes>

                {/* Public Routes */}
                <Route path="/" element={<Home />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/categories" element={<Categories />} />
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* Protected Student Routes */}
                <Route
                    path="/dashboard"
                    element={
                        <ProtectedRoute>
                            <Dashboard />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/profile"
                    element={
                        <ProtectedRoute>
                            <Profile />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/performance"
                    element={
                        <ProtectedRoute>
                            <Performance />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/test-instructions/:id"
                    element={
                        <ProtectedRoute>
                            <TestInstructions />
                        </ProtectedRoute>
                    }
                />

                <Route
                    path="/start-test/:id"
                    element={
                        <ProtectedRoute>
                            <Test />
                        </ProtectedRoute>
                    }
                />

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
                            <h3>Page Not Found</h3>
                            <p>The page you are looking for does not exist.</p>
                        </div>
                    }
                />

            </Routes>

            <Footer />
        </>
    );
};

export default App;
