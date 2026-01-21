import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Dashboard from "./pages/Dashboard";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Profile from "./pages/Profile";
import Reader from "./pages/Reader";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
    // Global state for search results shared between Navbar and Home
    const [searchResults, setSearchResults] = useState([]);

    return (
        <BrowserRouter>
            <Routes>
                {/* 1. PUBLIC ROUTES */}
                <Route path="/login" element={<Login />} />
                <Route path="/register" element={<Register />} />

                {/* 2. PROTECTED ROUTES (Requires Login) */}
                <Route element={
                    <ProtectedRoute>
                        {/* Layout contains the Navbar/Sidebar */}
                        <Layout onSearch={(results) => setSearchResults(results)} />
                    </ProtectedRoute>
                }>
                    {/* FIX: Pass setSearchResults as the 'onSearch' prop.
                        This enables the "Back to Library" button in Home.jsx to work.
                    */}
                    <Route 
                        path="/" 
                        element={
                            <Home 
                                books={searchResults} 
                                onSearch={setSearchResults} 
                            />
                        } 
                    />
                    
                    <Route path="/dashboard" element={<Dashboard />} />
                    
                    <Route path="/profile" element={<Profile />} />
                </Route>

                {/* 3. FULL-SCREEN READER (Protected but OUTSIDE Layout) */}
                <Route 
                    path="/reader/:id" 
                    element={
                        <ProtectedRoute>
                            <Reader />
                        </ProtectedRoute>
                    } 
                />

                {/* 4. CATCH-ALL REDIRECT */}
                <Route path="*" element={<Navigate to="/" />} />
            </Routes>
        </BrowserRouter>
    );
}

export default App;