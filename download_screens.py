import urllib.request
import os
import json
from bs4 import BeautifulSoup
import re

urls = {
    "Onboarding": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2VmYjcyOGQyZGU3NjQ1Mzg4M2Y3YzhkNzBmYTQ4NjA2EgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Dashboard": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzMxMDM4ODNmZDZiODRlNTg4ZjNkNDJjYmNiNDE0NTdhEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "ActiveWorkout": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzM2Yzk2OTBkNDY3MDQ0OGQ5OTAyMGZiMTRmYjg2NThhEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Summary": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Y2ZTYxYzU5NDU3MjRkZjU5M2E5NTM0MzQ4ZTY2ZTQxEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Quests": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzgwOTA5MjliNzVkMjRjYjc4MTYzMGM2ODUxMWZjZmY2EgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Settings": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2YyZjliOTUyMmQ2MDQwYTQ4OTBlYmMzY2U3MmMyNDgyEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "AICoach": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzUyNDViMTY5ZTgxODQ3ODZiMWEwNWM3NjA0MTFkZDcxEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Leaderboard": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2E1MTVmNzg0ZjczNzQzOGNhYzYxN2ViNzc1YzQ1YTAyEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "Progress": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2UyZWY1ZjYzZGYwMDRhMjBhNGRiZWI2OGE3OGIyY2JjEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "WorkoutDetail": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sXzJjNjIwMTkwN2FjNTRlMzY4ODI0MTUzODlkYmJmZWVhEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086",
    "ForgeAIChat": "https://contribution.usercontent.google.com/download?c=CgthaWRhX2NvZGVmeBJ8Eh1hcHBfY29tcGFuaW9uX2dlbmVyYXRlZF9maWxlcxpbCiVodG1sX2Y1ZjNjZGE0MjY4YzQ0OTc4ZWQwMmNmZDVmMWMyOWRiEgsSBxCG84jslRgYAZIBJAoKcHJvamVjdF9pZBIWQhQxMTQ5Njc3MjMzMjQ3NzU3NjIxNg&filename=&opi=89354086"
}

os.makedirs("frontend/src/pages", exist_ok=True)

for name, url in urls.items():
    print(f"Downloading {name}...")
    req = urllib.request.Request(url, headers={'User-Agent': 'Mozilla/5.0'})
    try:
        with urllib.request.urlopen(req) as response:
            html = response.read().decode('utf-8')
            soup = BeautifulSoup(html, 'html.parser')
            
            # Remove scripts
            for script in soup.find_all("script"):
                script.decompose()

            # 1. Hide mobile bottom nav bars and top navigation bars
            for nav in soup.find_all(["nav", "div"], class_=re.compile(r'fixed bottom-0|absolute left-1/2')):
                classes = nav.get('class', [])
                if isinstance(classes, str):
                    classes = classes.split()
                if 'hidden' not in classes:
                    nav['class'] = classes + ['hidden', '!hidden']

            # 2. Hide ALL desktop sidebars and navs (in-page ones)
            for aside in soup.find_all(["aside", "nav"]):
                classes_str = " ".join(aside.get('class', []))
                if "w-64" in classes_str or "border-r" in classes_str:
                    classes = aside.get('class', [])
                    if isinstance(classes, str):
                        classes = classes.split()
                    if 'lg:hidden' not in classes:
                        aside['class'] = classes + ['hidden', 'lg:hidden', '!hidden']
            
            # 3. Strip left margins from main tags to let the global wrapper handle it
            for main_tag in soup.find_all("main"):
                classes = main_tag.get('class', [])
                if isinstance(classes, str):
                    classes = classes.split()
                classes = [c for c in classes if not c.endswith('ml-64')]
                main_tag['class'] = classes

            # 4. Inject Hamburger Menu button and Ensure headers span the correct width
            for header in soup.find_all("header"):
                classes = header.get('class', [])
                if isinstance(classes, str):
                    classes = classes.split()
                classes = [c for c in classes if not c.startswith('w-[') and c != 'w-full' and not c.startswith('lg:w-[')]
                classes.extend(['w-full', 'lg:w-[calc(100%-16rem)]', 'right-0'])
                header['class'] = classes

                hamburger = soup.new_tag("button")
                hamburger['class'] = "lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0"
                hamburger['onclick'] = "document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"
                icon = soup.new_tag("span")
                icon['class'] = "material-symbols-outlined text-2xl"
                icon.string = "menu"
                hamburger.append(icon)
                header.insert(0, hamburger)

            # 3. Replace navigation hrefs
            route_map = {
                'dashboard': '/dashboard',
                'workouts': '/workout',
                'analytics': '/progress',
                'nutrition': '/workout-detail',
                'community': '/quests',
                'settings': '/settings',
                'support': '/chat'
            }
            for a in soup.find_all("a"):
                text = a.get_text(strip=True).lower()
                for key, route in route_map.items():
                    if key in text:
                        a['href'] = route
                        break
                
            clean_html = str(soup.body) if soup.body else str(soup)
            
            # Escape backticks and $ for template literal
            clean_html = clean_html.replace('`', '\\`').replace('$', '\\$')
            
            component_code = f"""import React from 'react';
import {{ Link }} from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function {name}() {{
    useHtmlNavigation();
    
    const htmlContent = `{clean_html}`;
    return (
        <div dangerouslySetInnerHTML={{{{ __html: htmlContent }}}} />
    );
}}
"""
            with open(f"frontend/src/pages/{name}.jsx", "w", encoding="utf-8") as f:
                f.write(component_code)
            print(f"Created {name}.jsx")
    except Exception as e:
        print(f"Error downloading {name}: {e}")

# Now let's create App.jsx with routing
app_jsx = """import React, { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useNavigate } from 'react-router-dom';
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
          <button onClick={() => handleNav('/workout')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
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

function DesktopSidebar() {
  const navigate = useNavigate();
  return (
    <aside className="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 bg-white py-6 z-50">
      <div className="px-6 mb-8">
        <h1 className="text-2xl font-black italic tracking-tighter text-blue-600 font-lexend">FORGEAI</h1>
        <p className="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">PERFORMANCE TRACKING</p>
      </div>
      <nav className="flex-1 space-y-1 px-3 overflow-y-auto font-lexend">
        <button onClick={() => navigate('/dashboard')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">dashboard</span> Dashboard
        </button>
        <button onClick={() => navigate('/workout')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">fitness_center</span> Workouts
        </button>
        <button onClick={() => navigate('/progress')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">leaderboard</span> Analytics
        </button>
        <button onClick={() => navigate('/workout-detail')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">restaurant</span> Nutrition
        </button>
        <button onClick={() => navigate('/quests')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">groups</span> Community
        </button>
      </nav>
      <div className="px-3 mt-auto pt-6 space-y-1 border-t border-slate-100">
        <button onClick={() => navigate('/settings')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">settings</span> Settings
        </button>
        <button onClick={() => navigate('/chat')} className="w-full flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 rounded-xl transition-all">
          <span className="material-symbols-outlined">help</span> Support
        </button>
      </div>
    </aside>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <DesktopSidebar />
      <div className="lg:ml-64">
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
    </BrowserRouter>
  );
}
"""

with open("frontend/src/App.jsx", "w", encoding="utf-8") as f:
    f.write(app_jsx)
print("Created App.jsx")

# Create simple index.js/main.jsx if needed (Vite uses main.jsx)
main_jsx = """import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
"""
with open("frontend/src/main.jsx", "w", encoding="utf-8") as f:
    f.write(main_jsx)

print("Created main.jsx")
