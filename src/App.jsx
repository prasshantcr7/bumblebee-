import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import Dashboard from './pages/Dashboard';
import RoadmapGenerator from './pages/RoadmapGenerator';

function App() {
  return (
    <BrowserRouter>
      {/* The Glassmorphism Nav */}
      <nav className="glass-nav">
        <Link to="/" className="brand-text">Bumble Tree</Link>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <Link to="/generator" className="btn-secondary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Create Roadmap</Link>
          <Link to="/dashboard" className="btn-primary" style={{ padding: '0.5rem 1rem', fontSize: '0.875rem' }}>Dashboard</Link>
        </div>
      </nav>

      <main>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/generator" element={<RoadmapGenerator />} />
        </Routes>
      </main>
    </BrowserRouter>
  );
}

export default App;
