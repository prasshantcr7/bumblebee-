import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { GoogleGenerativeAI } from '@google/generative-ai';
import { Loader2 } from 'lucide-react';

const PREDEFINED_COURSES = [
  {
    name: "Python",
    estimatedTime: "8 Weeks",
    roadmap: [
      { id: 1, title: "Python Basics", description: "Variables, data types, and basic arithmetic.", status: "pending" },
      { id: 2, title: "Control Flow", description: "If statements, for loops, and while loops.", status: "pending" },
      { id: 3, title: "Functions & Logic", description: "Define functions, scope, and basic arguments.", status: "pending" },
      { id: 4, title: "Data Structures", description: "Lists, Dictionaries, Sets, and Tuples.", status: "pending" },
      { id: 5, title: "Object-Oriented Python", description: "Classes, objects, inheritance, and methods.", status: "pending" }
    ]
  },
  {
    name: "JavaScript",
    estimatedTime: "6 Weeks",
    roadmap: [
      { id: 1, title: "JS Fundamentals", description: "Variables (let/const), primitive types.", status: "pending" },
      { id: 2, title: "DOM Manipulation", description: "Select elements and add event listeners.", status: "pending" },
      { id: 3, title: "Async JavaScript", description: "Promises, async/await, and Fetch API.", status: "pending" },
      { id: 4, title: "Modern ES6+", description: "Arrow functions, destructuring, and modules.", status: "pending" }
    ]
  },
  {
    name: "React.js",
    estimatedTime: "10 Weeks",
    roadmap: [
      { id: 1, title: "React Basics", description: "JSX, Components, and Props.", status: "pending" },
      { id: 2, title: "State & Lifecycle", description: "useState, useEffect, and reactivity.", status: "pending" },
      { id: 3, title: "Routing", description: "React Router, Navigation, Links.", status: "pending" },
      { id: 4, title: "State Management", description: "Context API, Redux/Zustand.", status: "pending" }
    ]
  },
  {
    name: "C++",
    estimatedTime: "12 Weeks",
    roadmap: [
      { id: 1, title: "Syntax & Pointers", description: "Memory management, refs, and pointers.", status: "pending" },
      { id: 2, title: "OOP in C++", description: "Constructors, destructors, and polymorphism.", status: "pending" },
      { id: 3, title: "STL Framework", description: "Vectors, Iterators, and Algorithms.", status: "pending" }
    ]
  }
];

const RoadmapGenerator = () => {
  const [prompt, setPrompt] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const loadPredefined = (course) => {
    const newSkillData = {
      id: Date.now().toString() + Math.random().toString(36).substr(2, 5),
      name: course.name,
      estimatedTime: course.estimatedTime,
      roadmap: course.roadmap,
      createdAt: new Date().toISOString()
    };
    
    const existingData = JSON.parse(localStorage.getItem('bumbleTreeSkills') || '[]');
    existingData.push(newSkillData);
    localStorage.setItem('bumbleTreeSkills', JSON.stringify(existingData));
    navigate('/dashboard');
  };

  const handleGenerate = async (e) => {
    e.preventDefault();
    if (!prompt.trim()) return;
    
    setIsGenerating(true);
    setError('');
    
    try {
      const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("Gemini API Key is missing. Please check .env file.");
      }

      const genAI = new GoogleGenerativeAI(apiKey);
      const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

      const systemInstruction = `You are the Bumble Tree AI. The user wants to learn a new skill or build a project.
      Generate a practical, step-by-step roadmap. Return ONLY a pure JSON object containing EXACTLY two keys:
      1. 'estimatedTime' (a string estimating the total time to learn, e.g., "6 Weeks")
      2. 'steps' (a JSON array of objects).
      
      Each object inside the 'steps' array must have exactly these keys: 'id' (a number), 'title' (string), 'description' (string, short), 'status' (always "pending").
      Do not include any markdown format like \`\`\`json. Just the raw JSON string. Example: {"estimatedTime":"4 Weeks","steps":[{"id":1,"title":"Basics","description":"Learn syntax","status":"pending"}]}`;

      const result = await model.generateContent(`${systemInstruction}\n\nUser request: I want to learn ${prompt}`);
      const response = await result.response;
      let text = response.text().trim();
      
      // Clean up potential markdown formatting from Gemini
      if (text.startsWith('```json')) {
        text = text.substring(7, text.length - 3).trim();
      } else if (text.startsWith('```')) {
        text = text.substring(3, text.length - 3).trim();
      }

      const parsedResponse = JSON.parse(text);

      // Save to localStorage
      const newSkillData = {
        id: Date.now().toString(),
        name: prompt,
        estimatedTime: parsedResponse.estimatedTime || "Unknown",
        roadmap: parsedResponse.steps || [],
        createdAt: new Date().toISOString()
      };

      const existingData = JSON.parse(localStorage.getItem('bumbleTreeSkills') || '[]');
      existingData.push(newSkillData);
      localStorage.setItem('bumbleTreeSkills', JSON.stringify(existingData));

      // Redirect to dashboard
      navigate('/dashboard');

    } catch (err) {
      console.error(err);
      setError(err.message || 'Failed to generate roadmap. Please try again.');
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div className="container" style={{ paddingTop: '4rem', paddingBottom: '4rem', minHeight: 'calc(100vh - 80px)' }}>
      <div style={{ maxWidth: '800px', margin: '0 auto' }}>
        <h1 className="display-text" style={{ fontSize: '3rem', marginBottom: '1rem' }}>Create Your Path</h1>
        <p style={{ opacity: 0.8, marginBottom: '3rem', fontSize: '1.125rem' }}>
          Tell us what skill you want to master or what project you want to build. Our AI will automatically generate a step-by-step roadmap for you to track.
        </p>

        <div className="glass-modal">
          <form onSubmit={handleGenerate} style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
            <div>
              <label htmlFor="skillInput" className="label-md" style={{ display: 'block', marginBottom: '0.5rem', color: 'var(--primary)' }}>
                I want to learn...
              </label>
              <input 
                id="skillInput"
                type="text" 
                placeholder="e.g., Python, UI/UX Design, React Native..." 
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                disabled={isGenerating}
                style={{ fontSize: '1.25rem', padding: '1.25rem' }}
              />
            </div>

            {error && (
              <div style={{ color: '#ba1a1a', background: '#ffdad6', padding: '1rem', borderRadius: '0.5rem', fontSize: '0.875rem' }}>
                {error}
              </div>
            )}

            <button 
              type="submit" 
              className="btn-primary" 
              disabled={isGenerating || !prompt.trim()}
              style={{ padding: '1.25rem', fontSize: '1.125rem', marginTop: '0.5rem', opacity: (isGenerating || !prompt.trim()) ? 0.7 : 1 }}
            >
              {isGenerating ? (
                <>
                  <Loader2 className="animate-spin" style={{ animation: 'spin 2s linear infinite' }} />
                  Generating Custom Roadmap...
                </>
              ) : (
                'Generate Custom Roadmap'
              )}
            </button>
          </form>

          {/* Preset Top Languages Grid (0 Latency) */}
          <div style={{ marginTop: '3rem', paddingTop: '2rem', borderTop: '1px solid rgba(133, 116, 98, 0.2)' }}>
            <span className="label-md" style={{ color: 'var(--tertiary)' }}>Or select a top language for instant loading:</span>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '1rem', marginTop: '1.5rem' }}>
              {PREDEFINED_COURSES.map(course => (
                <button 
                  key={course.name}
                  type="button"
                  disabled={isGenerating}
                  onClick={() => loadPredefined(course)}
                  style={{ 
                    padding: '0.75rem 1.5rem', 
                    borderRadius: '2rem', 
                    background: 'var(--surface-high)', 
                    border: '1px solid rgba(133, 116, 98, 0.3)',
                    cursor: 'pointer',
                    fontSize: '1rem',
                    fontWeight: 600,
                    transition: 'all 0.2s',
                    color: 'var(--on-surface)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '0.5rem'
                  }}
                  onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-highest)'; e.currentTarget.style.borderColor = 'var(--primary)'; }}
                  onMouseLeave={e => { e.currentTarget.style.background = 'var(--surface-high)'; e.currentTarget.style.borderColor = 'rgba(133, 116, 98, 0.3)'; }}
                >
                  {course.name} <span style={{ opacity: 0.6, fontSize: '0.85rem', fontWeight: 400 }}>({course.estimatedTime})</span>
                </button>
              ))}
            </div>
          </div>
          
          <style>{`
            @keyframes spin { 100% { transform: rotate(360deg); } }
          `}</style>
        </div>
      </div>
    </div>
  );
};

export default RoadmapGenerator;
