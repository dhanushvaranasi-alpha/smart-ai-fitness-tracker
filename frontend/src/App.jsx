import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import Onboarding from './pages/Onboarding';
import Dashboard from './pages/Dashboard';
import ActiveWorkout from './pages/ActiveWorkout';
import Summary from './pages/Summary';
import Quests from './pages/Quests';
import Settings from './pages/Settings';
import AICoach from './pages/AICoach';
import Leaderboard from './pages/Leaderboard';
import Progress from './pages/Progress';
import WorkoutDetail from './pages/WorkoutDetail';
import ForgeAIChat from './pages/ForgeAIChat';

function MobileSidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const handleOpen = () => setIsOpen(true);
    document.addEventListener('open-mobile-sidebar', handleOpen);
    return () => document.removeEventListener('open-mobile-sidebar', handleOpen);
  }, []);

  if (!isOpen) return null;

  const handleNav = (path) => {
    navigate(path);
    setIsOpen(false);
  };

  return (
    <div className="fixed inset-0 z-[100] lg:hidden flex">
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
        onClick={() => setIsOpen(false)}
      />
      
      {/* Sidebar */}
      <div className="relative w-64 h-full bg-white dark:bg-slate-950 shadow-2xl flex flex-col py-6 animate-in slide-in-from-left duration-300 z-10">
        <div className="px-6 mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-2xl font-black italic tracking-tighter text-blue-600 font-lexend">FORGEAI</h1>
            <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">MENU</p>
          </div>
          <button onClick={() => setIsOpen(false)} className="p-2 text-slate-500 hover:text-blue-600">
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>
        
        <nav className="flex-1 space-y-1 px-3 overflow-y-auto font-lexend">
          <button onClick={() => handleNav('/dashboard')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">dashboard</span> Dashboard
          </button>
          <button onClick={() => handleNav('/aicoach')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">psychology</span> AI Coach
          </button>
          <button onClick={() => handleNav('/workout-detail')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">fitness_center</span> Workouts
          </button>
          <button onClick={() => handleNav('/progress')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">leaderboard</span> Analytics
          </button>
          <button onClick={() => handleNav('/workout-detail')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">restaurant</span> Nutrition
          </button>
          <button onClick={() => handleNav('/quests')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">groups</span> Community
          </button>
        </nav>
        
        <div className="px-3 mt-auto pt-6 space-y-1 border-t border-slate-100">
          <button onClick={() => handleNav('/settings')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">settings</span> Settings
          </button>
          <button onClick={() => handleNav('/chat')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
            <span className="material-symbols-outlined">help</span> Support
          </button>
        </div>
      </div>
    </div>
  );
}

function BottomNavBar() {
  const navigate = useNavigate();
  const location = useLocation();

  if (location.pathname === '/') return null;

  const items = [
    { path: '/dashboard',    icon: 'dashboard',   label: 'Dashboard' },
    { path: '/aicoach',      icon: 'psychology',  label: 'AI Coach'  },
    { path: '/progress',     icon: 'insights',    label: 'Progress'  },
    { path: '/leaderboard',  icon: 'leaderboard', label: 'Leaders'   },
    { path: '/settings',     icon: 'settings',    label: 'Profile'   },
  ];

  return (
    <nav className="lg:hidden fixed bottom-0 left-0 w-full bg-white dark:bg-zinc-950 flex justify-around items-center h-20 border-t border-zinc-100 dark:border-zinc-800 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      {items.map(({ path, icon, label }) => {
        const isActive = location.pathname === path;
        return (
          <button
            key={path}
            onClick={() => navigate(path)}
            className={`flex flex-col items-center justify-center px-3 py-1.5 rounded-xl active:scale-90 transition-transform duration-200 ${
              isActive
                ? 'text-blue-600 dark:text-blue-400'
                : 'text-zinc-400 dark:text-zinc-600 hover:text-blue-500'
            }`}
          >
            <span
              className="material-symbols-outlined text-[24px]"
              style={isActive ? { fontVariationSettings: "'FILL' 1" } : undefined}
            >
              {icon}
            </span>
            <span className="font-lexend text-[10px] font-semibold uppercase tracking-wider mt-0.5">
              {label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div>
        <Routes>
          <Route path="/" element={<Onboarding />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/workout" element={<ActiveWorkout />} />
          <Route path="/summary" element={<Summary />} />
          <Route path="/quests" element={<Quests />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/aicoach" element={<AICoach />} />
          <Route path="/leaderboard" element={<Leaderboard />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/workout-detail" element={<WorkoutDetail />} />
          <Route path="/chat" element={<ForgeAIChat />} />
        </Routes>
      </div>
      <MobileSidebar />
      <BottomNavBar />
    </BrowserRouter>
  );
}
