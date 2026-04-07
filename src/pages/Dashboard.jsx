import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CheckCircle, Circle, Trash2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const DEFAULT_BACKEND_DB = [
  {
    id: "demo_skill_1",
    name: "Master React & UI/UX Navigation",
    createdAt: new Date().toISOString(),
    roadmap: [
      { id: 1, title: "Understand Framework Fundamentals", description: "Learn React constraints, component rendering, props, state, and hooks natively.", status: "completed" },
      { id: 2, title: "Framer Motion Dynamics", description: "Implement spring physics and scroll tracking routines for organic user interfaces.", status: "completed" },
      { id: 3, title: "Glassmorphism Context", description: "Build complex layered alpha-transparency interfaces.", status: "pending" },
      { id: 4, title: "Three.js / Spline Interactivity", description: "Incorporate floating 3D assets or raw splines effectively into the UI without breaking pointer events.", status: "pending" }
    ]
  }
];

const Dashboard = () => {
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    const existing = localStorage.getItem('bumbleTreeSkills');
    if (!existing) {
      // Seed backend defaults
      localStorage.setItem('bumbleTreeSkills', JSON.stringify(DEFAULT_BACKEND_DB));
      setSkills(DEFAULT_BACKEND_DB);
    } else {
      setSkills(JSON.parse(existing));
    }
  }, []);

  const toggleStep = (skillId, stepId) => {
    const updatedSkills = skills.map(skill => {
      if (skill.id === skillId) {
        const updatedRoadmap = skill.roadmap.map(step => {
          if (step.id === stepId) {
            return { ...step, status: step.status === 'completed' ? 'pending' : 'completed' };
          }
          return step;
        });
        return { ...skill, roadmap: updatedRoadmap };
      }
      return skill;
    });

    setSkills(updatedSkills);
    localStorage.setItem('bumbleTreeSkills', JSON.stringify(updatedSkills));
  };

  const deleteSkill = (skillId) => {
    const updatedSkills = skills.filter(s => s.id !== skillId);
    setSkills(updatedSkills);
    localStorage.setItem('bumbleTreeSkills', JSON.stringify(updatedSkills));
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: '3rem' }}>
        <div>
          <span className="label-md" style={{ color: 'var(--tertiary)' }}>Your Tracker</span>
          <h1 className="display-text" style={{ fontSize: '3rem', marginTop: '0.5rem' }}>Learning Dashboard</h1>
        </div>
        <Link to="/generator" className="btn-primary">Add New Goal</Link>
      </div>

      {skills.length === 0 ? (
        <div className="card" style={{ textAlign: 'center', padding: '4rem 2rem', border: '1px dashed rgba(133, 116, 98, 0.4)' }}>
          <h3 className="display-text" style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--on-surface-variant)' }}>It looks a bit empty here.</h3>
          <p style={{ opacity: 0.7, marginBottom: '2rem' }}>Start your journey by generating a learning roadmap!</p>
          <Link to="/generator" className="btn-primary">Generate Roadmap</Link>
        </div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(400px, 1fr))', gap: '2rem' }}>
          <AnimatePresence>
            {skills.map(skill => {
              const completed = skill.roadmap.filter(s => s.status === 'completed').length;
              const total = skill.roadmap.length;
              const percent = total > 0 ? Math.round((completed / total) * 100) : 0;

              return (
                <motion.div 
                  key={skill.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="card"
                  style={{ display: 'flex', flexDirection: 'column' }}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1.5rem' }}>
                    <div style={{ flex: 1 }}>
                      <h2 className="display-text" style={{ fontSize: '1.75rem', color: 'var(--primary)', marginBottom: '0.5rem' }}>
                        {skill.name}
                      </h2>
                      {(skill.estimatedTime && skill.estimatedTime !== "Unknown") && (
                        <span style={{ fontSize: '0.85rem', background: 'var(--surface-high)', padding: '0.35rem 0.85rem', borderRadius: '1rem', color: 'var(--on-surface-variant)', border: '1px solid rgba(133, 116, 98, 0.2)' }}>
                          ⏱️ Est. Time: {skill.estimatedTime}
                        </span>
                      )}
                    </div>
                    <button 
                      onClick={() => deleteSkill(skill.id)}
                      style={{ background: 'transparent', border: 'none', cursor: 'pointer', color: 'var(--on-surface)', opacity: 0.4 }}
                      title="Delete Goal"
                    >
                      <Trash2 size={20} />
                    </button>
                  </div>

                  {/* Advanced Continuous Progress Bar UI/UX */}
                  <div style={{ marginBottom: '2rem' }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                      <span className="label-md" style={{ fontWeight: 600 }}>Ascension Progress</span>
                      <span className="label-md" style={{ color: 'var(--primary)', fontWeight: 'bold' }}>{percent}%</span>
                    </div>
                    
                    {/* The Smooth Continuous Progress Bar */}
                    <div style={{ width: '100%', height: '14px', background: 'var(--surface-highest)', borderRadius: '20px', overflow: 'hidden', boxShadow: 'inset 0 2px 4px rgba(0,0,0,0.05)' }}>
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${percent}%` }}
                        transition={{ duration: 1.2, type: "spring", stiffness: 40 }}
                        style={{ 
                          height: '100%', 
                          background: 'linear-gradient(90deg, #835400, #e69a0b)', 
                          borderRadius: '20px',
                          position: 'relative'
                        }}
                      />
                    </div>
                  </div>

                  {/* Notebook LM Style Mindmap/Pinboard Grid */}
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: '1.5rem', marginTop: '1rem', width: '100%' }}>
                    {skill.roadmap.map((step, idx) => {
                      // Determine if this step is the "Active Target" (the first pending step)
                      const firstPendingIndex = skill.roadmap.findIndex(s => s.status === 'pending');
                      const isActiveTarget = idx === firstPendingIndex;

                      return (
                        <div 
                          key={step.id} 
                          onClick={() => toggleStep(skill.id, step.id)}
                          style={{ 
                            display: 'flex', 
                            flexDirection: 'column',
                            gap: '1rem', 
                            padding: '1.5rem', 
                            background: step.status === 'completed' ? 'var(--surface)' : 'var(--surface-low)', 
                            borderRadius: '1.5rem',
                            cursor: 'pointer',
                            position: 'relative',
                            overflow: 'hidden',
                            transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                            border: step.status === 'completed' 
                              ? '1px solid rgba(131, 84, 0, 0.4)' 
                              : isActiveTarget 
                                ? '1px dashed var(--primary)' 
                                : '1px solid rgba(133, 116, 98, 0.15)',
                            transform: isActiveTarget ? 'translateY(-4px)' : 'translateY(0)',
                            boxShadow: isActiveTarget ? '0 15px 30px rgba(0,0,0,0.06)' : 'none',
                            opacity: step.status === 'completed' ? 0.7 : 1
                          }}
                          onMouseEnter={e => { if(!isActiveTarget) e.currentTarget.style.transform = 'translateY(-2px)' }}
                          onMouseLeave={e => { if(!isActiveTarget) e.currentTarget.style.transform = 'translateY(0)' }}
                        >
                          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                            <div style={{ zIndex: 2, paddingRight: '1rem', flex: 1 }}>
                              <h4 style={{ fontWeight: 600, fontSize: '1.1rem', marginBottom: '0.5rem', color: step.status === 'completed' ? 'var(--tertiary)' : 'var(--on-surface)', textDecoration: step.status === 'completed' ? 'line-through' : 'none' }}>
                                {step.title}
                              </h4>
                              <p style={{ fontSize: '0.9rem', color: 'var(--on-surface-variant)', lineHeight: 1.4 }}>{step.description}</p>
                            </div>
                            
                            <div style={{ color: step.status === 'completed' ? 'var(--primary)' : 'var(--tertiary)', zIndex: 2 }}>
                              {step.status === 'completed' ? <CheckCircle size={24} /> : <Circle size={24} />}
                            </div>
                          </div>

                          {/* The Jumping Tracking Bee */}
                          {isActiveTarget && (
                            <motion.div 
                              layoutId={`tracker-bee-${skill.id}`}
                              style={{
                                position: 'absolute',
                                right: '1.5rem',
                                bottom: '1.5rem',
                                width: '45px',
                                height: '45px',
                                zIndex: 1
                              }}
                            >
                              <motion.img 
                                src="/transparent_bee.png"
                                alt="Active Tracker"
                                style={{
                                  width: '100%',
                                  height: '100%',
                                  objectFit: 'contain',
                                  filter: 'drop-shadow(0px 10px 10px rgba(131, 84, 0, 0.2))'
                                }}
                                animate={{ y: [-3, 3, -3], rotate: [-2, 2, -2] }}
                                transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                              />
                            </motion.div>
                          )}
                        </div>
                      );
                    })}
                  </div>

                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
