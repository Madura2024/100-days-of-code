import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Beaker, Github, Terminal } from 'lucide-react';
import DayCard from './components/DayCard';
import LabWorkspace from './components/LabWorkspace';
import { day1 } from './algorithms/day1';

import './App.css';
import './components/DayCard.css';
import './components/LabWorkspace.css';

import { usePersistence } from './hooks/usePersistence';

function App() {
  const [selectedDay, setSelectedDay] = useState<number | null>(null);
  const { db, loading, updateDay } = usePersistence();

  // Map backend DB to UI days
  const days = Array.from({ length: 100 }, (_, i) => {
    const dayNum = i + 1;
    const dayData = db[String(dayNum)];

    if (dayNum === 1 && !dayData) return { ...day1, status: 'available' as const };

    return {
      id: dayNum,
      title: dayNum === 1 ? day1.title : (dayData?.status !== 'locked' ? (dayNum === 1 ? day1.title : 'Day ' + dayNum) : 'Locked'),
      status: (dayData?.status as 'locked' | 'available' | 'completed') || (dayNum === 1 ? 'available' : 'locked'),
      description: dayNum === 1 ? day1.description : "",
      complexity: dayNum === 1 ? day1.complexity : { time: "", space: "" },
      code: dayData?.code || (dayNum === 1 ? day1.code : "")
    };
  });

  const activeAlgorithm = selectedDay ? days.find(d => d.id === selectedDay) || null : null;

  return (
    <div className="app-container">
      <header className="header">
        <nav className="nav glass">
          <div className="logo-container">
            <Beaker className="logo-icon" size={24} />
            <span className="logo-text">Micro<span className="gradient-text">Algo</span>Lab</span>
          </div>
          <div className="nav-links">
            <a href="#lab" className="nav-link">Lab</a>
            <a href="#docs" className="nav-link">Docs</a>
            <button className="github-btn glass">
              <Github size={18} />
              <span>GitHub</span>
            </button>
          </div>
        </nav>
      </header>

      <main className="hero">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="hero-content"
        >
          <div className="badge glass">
            <Terminal size={14} />
            <span>100 Days of Code Challenge</span>
          </div>
          <h1 className="hero-title">
            100 Days of <br />
            <span className="gradient-text">Micro Algorithms</span>
          </h1>
          <p className="hero-description">
            A laboratory for elegant, efficient, and visualized algorithm implementations.
            One day at a time, building a foundation of computational logic.
          </p>
          <div className="hero-actions">
            <button className="primary-btn">Start Experimenting</button>
            <button className="secondary-btn glass" onClick={() => (window.location.hash = '#lab')}>
              View Roadmap
            </button>
          </div>
        </motion.div>

        <section id="lab" className="lab-grid-section">
          <div className="section-header">
            <h2>The Lab Grid</h2>
            <p>Select a day to view the micro-implementation.</p>
          </div>

          <div className="grid">
            {days.map((day) => (
              <DayCard
                key={day.id}
                day={day.id}
                status={day.status}
                title={day.id === 1 ? day.title : undefined}
                onClick={(id) => setSelectedDay(id)}
              />
            ))}
          </div>
        </section>
      </main>

      <footer className="footer glass">
        <p>© 2026 Micro Algorithms Lab • Built with precision</p>
      </footer>

      {/* Overlays / Modals */}
      <AnimatePresence>
        {selectedDay && activeAlgorithm && (
          <div className="modal-overlay">
            <LabWorkspace
              algorithm={activeAlgorithm as any}
              onClose={() => setSelectedDay(null)}
              onComplete={(id, code) => updateDay(id, 'completed', code)}
            />
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedDay(null)}
              className="backdrop"
            />
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default App;
