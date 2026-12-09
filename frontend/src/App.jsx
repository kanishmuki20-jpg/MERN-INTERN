
import React from 'react';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import DashBoard from './pages/DashBoard';
import Login from './pages/Login';
import Register from './pages/Register';
import About from './components/About';
import Student from './components/Students';
import Setting from './components/Setting';
import AIChat from './pages/AIChat';
import { Routes, Route } from 'react-router-dom';
import Crash from './pages/Crash';
import ErrorBoundary from './components/ErrorBoundary';

const App = () => {
  return (
    <div>
      <Navbar />

      <div className="flex">
        <Sidebar />

        <ErrorBoundary>
          <Routes>
            <Route path="/" element={<DashBoard />} />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/about" element={<About />} />
            <Route path="/student" element={<Student />} />
            <Route path="/ai-chat" element={<AIChat />} />
            <Route path="/setting" element={<Setting />} />
            <Route path="/crash" element={<Crash />} />
          </Routes>
        </ErrorBoundary>
      </div>

      <Footer />
    </div>
  );
};

export default App;
