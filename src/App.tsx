import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Navigation } from './components/Navigation';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { Projects } from './pages/Projects';
import { Contact } from './pages/Contact';
import { ProjectDetail } from './pages/ProjectDetail';

function App() {
  const [isDark, setIsDark] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('theme') === 'dark';
    }
    return false;
  });

  useEffect(() => {
    localStorage.setItem('theme', isDark ? 'dark' : 'light');
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const toggleDark = () => setIsDark(!isDark);

  return (
    <Router>
      <div className={isDark ? 'dark' : ''}>
        <Navigation isDark={isDark} onToggleDark={toggleDark} />
        <Routes>
          <Route path="/" element={<Home isDark={isDark} />} />
          <Route path="/about" element={<About isDark={isDark} />} />
          <Route path="/projects" element={<Projects isDark={isDark} />} />
          <Route path="/project/:id" element={<ProjectDetail isDark={isDark} />} />
          <Route path="/contact" element={<Contact isDark={isDark} />} />
        </Routes>
        <footer className={`${isDark ? 'bg-gray-950 text-gray-400' : 'bg-gray-900 text-gray-500'} py-8 text-center`}>
          <p>© 2026 SK Akshaya. Built with React, TypeScript, and Tailwind CSS.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
