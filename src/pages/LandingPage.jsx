import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import BumblebeeScroll from '../components/BumblebeeScroll';
import { Map, Zap, Target } from 'lucide-react';

const LandingPage = () => {
  return (
    <div style={{ position: 'relative' }}>
      {/* Background layer */}
      <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'var(--surface)', zIndex: -1 }} />
      
      {/* The Global Trailing Bee Cursor overlay */}
      <BumblebeeScroll />
      
      {/* 0% Scroll: Hero Section */}
      <section style={{ height: '100vh', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: '0 10%', pointerEvents: 'none' }}>
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          style={{ maxWidth: '800px', pointerEvents: 'auto' }}
        >
          <span className="label-md" style={{ color: 'var(--secondary)' }}>Start Your Journey</span>
          <h1 className="display-text" style={{ fontSize: '4.5rem', lineHeight: '1.1', marginTop: '1rem', marginBottom: '2rem' }}>
            Unstoppable <br/>
            Growth With <span style={{ color: 'var(--primary)' }}>Bumble Tree</span>
          </h1>
          <p style={{ fontSize: '1.25rem', opacity: 0.8, marginBottom: '3rem', maxWidth: '600px' }}>
            Scroll down to explore how the Digital Arboretum empowers your skills tracking. (And watch the bee!)
          </p>
        </motion.div>
      </section>

      {/* 25% Scroll: Create Roadmap (Text Left) */}
      <section style={{ height: '100vh', display: 'flex', alignItems: 'center', padding: '0 10%', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '500px', width: '50%', pointerEvents: 'auto' }}>
          <div style={{ width: '80px', height: '80px', background: 'var(--primary-container)', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--on-primary-container)' }}>
            <Map size={40} />
          </div>
          <h2 className="display-text" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Create Road Map</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Tell our Gemini AI exactly what skill you want to learn or project you want to build. It will instantly generate an intelligent, step-by-step career path tailored directly to your unstoppable level of ambition.
          </p>
          <Link to="/generator" className="btn-primary">Start Generation</Link>
        </div>
      </section>

      {/* 50% Scroll: Track Skill (Text Right) */}
      <section style={{ height: '100vh', display: 'flex', alignItems: 'center', justifyContent: 'flex-end', padding: '0 10%', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '500px', width: '50%', textAlign: 'left', pointerEvents: 'auto' }}>
          <div style={{ width: '80px', height: '80px', background: 'var(--secondary-container)', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: 'var(--on-secondary-container)' }}>
            <Target size={40} />
          </div>
          <h2 className="display-text" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Track A Skill</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Your dashboard is your haven. Monitor your learning journey as you progress through each step. Keep an eye on your ongoing courses and watch those percentage bars fill up with every milestone conquered.
          </p>
          <Link to="/dashboard" className="btn-secondary">View Dashboard</Link>
        </div>
      </section>

      {/* 75% Scroll: Create Project (Text Left) */}
      <section style={{ height: '100vh', display: 'flex', alignItems: 'center', padding: '0 10%', pointerEvents: 'none' }}>
        <div style={{ maxWidth: '500px', width: '50%', pointerEvents: 'auto' }}>
          <div style={{ width: '80px', height: '80px', background: '#ffe6e6', borderRadius: '1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '2rem', color: '#93000a' }}>
            <Zap size={40} />
          </div>
          <h2 className="display-text" style={{ fontSize: '3rem', marginBottom: '1.5rem' }}>Create A Project</h2>
          <p style={{ fontSize: '1.25rem', opacity: 0.7, marginBottom: '2.5rem', lineHeight: '1.6' }}>
            Bring your knowledge into the real world. Generate project architectures that fuse your newly acquired skills into something beautiful and functional.
          </p>
          <Link to="/generator" className="btn-primary" style={{ background: '#93000a', color: 'white' }}>Plan Project</Link>
        </div>
      </section>

      {/* 100% Scroll: Final CTA (Honey pot where bee stays) */}
      <section style={{ height: '80vh', display: 'flex', alignItems: 'center', justifyContent: 'center', pointerEvents: 'none', position: 'relative' }}>
        
        {/* Decorative Honey Background Blob */}
        <div style={{ position: 'absolute', width: '400px', height: '400px', background: 'radial-gradient(circle, rgba(230,154,11,0.2) 0%, rgba(230,154,11,0) 70%)', top: '50%', left: '50%', transform: 'translate(-50%, -50%)', zIndex: -1 }} />

        <div style={{ textAlign: 'center', pointerEvents: 'auto' }}>
          <motion.div 
            animate={{ y: [-5, 5, -5] }}
            transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
            style={{ fontSize: '7rem', marginBottom: '0.5rem', filter: 'drop-shadow(0px 10px 15px rgba(230,154,11,0.4))' }}
          >
            🍯
          </motion.div>
          <h2 className="display-text" style={{ fontSize: '3.5rem', marginBottom: '2rem', color: '#835400' }}>Time for the Honey.</h2>
          <Link to="/dashboard" className="btn-primary" style={{ padding: '1.25rem 4rem', fontSize: '1.25rem', background: '#e69a0b', color: '#fff', border: 'none', boxShadow: '0 10px 30px rgba(230,154,11,0.4)' }}>
            Start Your Journey
          </Link>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
