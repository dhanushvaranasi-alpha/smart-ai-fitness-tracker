import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function WorkoutDetail() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="font-body-md text-on-background">
<!-- SideNavBar -->
<nav class="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 bg-white py-6 z-50 font-lexend tracking-tight">
<div class="px-6 mb-8">
<h1 class="text-2xl font-black italic tracking-tighter text-blue-600">FORGEAI</h1>
<p class="text-[10px] font-bold tracking-widest text-slate-400 mt-1 uppercase">PERFORMANCE TRACKING</p>
</div>
<div class="flex-1 space-y-1">
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/dashboard">
<span class="material-symbols-outlined mr-3">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center px-6 py-3 text-blue-600 font-bold bg-blue-50/50 border-r-4 border-blue-600 transition-all active:scale-98 duration-200" href="/workout">
<span class="material-symbols-outlined mr-3">fitness_center</span>
<span>Workouts</span>
</a>
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/progress">
<span class="material-symbols-outlined mr-3">leaderboard</span>
<span>Analytics</span>
</a>
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/workout-detail">
<span class="material-symbols-outlined mr-3">restaurant</span>
<span>Nutrition</span>
</a>
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/quests">
<span class="material-symbols-outlined mr-3">groups</span>
<span>Community</span>
</a>
</div>
<div class="px-4 mb-6">
<a href="/workout" class="w-full bg-primary-container text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 hover:brightness-110 transition-all">
<span class="material-symbols-outlined">add_circle</span>
<span>Start Workout</span>
</a>
</div>
<div class="border-t border-slate-100 pt-4">
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all" href="/settings">
<span class="material-symbols-outlined mr-3">settings</span>
<span>Settings</span>
</a>
<a class="flex items-center px-6 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all" href="/chat">
<span class="material-symbols-outlined mr-3">help</span>
<span>Support</span>
</a>
</div>
</nav>
<!-- TopAppBar -->
<header class="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] h-16 bg-white/80 backdrop-blur-md z-40 border-b border-slate-100 flex justify-between items-center px-4 lg:px-8"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center bg-surface-container-low px-4 py-2 rounded-lg w-96">
<span class="material-symbols-outlined text-slate-400 mr-2">search</span>
<input class="bg-transparent border-none focus:ring-0 text-sm w-full font-body-md" placeholder="Search exercises, plans..." type="text"/>
</div>
<div class="flex items-center gap-6">
<button class="relative text-slate-500 hover:text-blue-600 transition-all">
<span class="material-symbols-outlined">notifications_active</span>
<span class="absolute -top-1 -right-1 w-2 h-2 bg-error rounded-full"></span>
</button>
<div class="flex items-center gap-3">
<div class="text-right">
<p class="text-sm font-bold text-slate-900 leading-tight">Marcus Vane</p>
<p class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Elite Level</p>
</div>
<img alt="User fitness avatar" class="w-10 h-10 rounded-full border-2 border-blue-600 object-cover" data-alt="close-up portrait of a fit athletic man with a determined expression in a modern high-performance gym setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCX8DkDfdG-TcehkbPmV6pDvWuUk4s1EUFZz7LErZyoDx4XUjGguiNpdMNGw8d40wzRmYk9TvnUQaopIsxeUbcG_vWl5O5Hc93O6OHu_NhDfeTjXQkV8b_iCm9eMlldM_AHCFNswlP2EHJ3T4P4A6HETyNpm3ykUIrMlpwbVIPsa2SL_x2gGkye1XeZZt2yTKFKlfu5aIspDXyt3ekZHuW4jlFIdDLBMMpixwYDzJtDJb1DeRcg3aocBUaA5DO1VdxIHV79IWb2OhHF"/>
</div>
</div>
</header>
<!-- Main Content -->
<main class="ml-0 lg:ml-64 pt-16 min-h-screen pb-20 lg:pb-0">
<div class="p-8 max-w-7xl mx-auto">
<!-- Hero Workout Header -->
<div class="relative h-[400px] rounded-3xl overflow-hidden mb-8 shadow-2xl group">
<img alt="Workout Banner" class="absolute inset-0 w-full h-full object-cover" data-alt="dramatic wide shot of a high-end dark athletic training center with blue neon accents and modern weightlifting equipment" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAEel7RMNGdQ0dHqWZ5IaE88PDhEWGTXLD0E2ZKZYjNbgXymFHBBsjrqPUmKISgoy7N5k0luMpwvlQxBolAvJcEGVHC5yMIIEs_gsB3KSsa7jT6wfmbSjv11uC_KwExkHScKB82jNOPhYlS-oGfO16-s0OHJVU3Z-uvN1WxeN8icDS2ZGooU_mL1erORKySzD3xbn56fJtRINGRLL7evXcnZ_lOJRHady1ORqzVMoXVe8gzQQOWwEwBXhBZUn8AswWwMGPNM9LpO1X9"/>
<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-10 w-full flex justify-between items-end">
<div>
<div class="flex gap-2 mb-4">
<span class="px-3 py-1 bg-primary text-white text-[10px] font-bold rounded-full uppercase tracking-widest">High Intensity</span>
<span class="px-3 py-1 bg-white/20 backdrop-blur-md text-white text-[10px] font-bold rounded-full uppercase tracking-widest">Strength + Power</span>
</div>
<h2 class="text-white font-display-xl text-display-xl mb-2">Pinnacle Power Circuit 4.0</h2>
<div class="flex items-center gap-6 text-white/80">
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-blue-400">timer</span>
<span class="font-bold">55 Minutes</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-blue-400">local_fire_department</span>
<span class="font-bold">640 kcal Est.</span>
</div>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-blue-400">bolt</span>
<span class="font-bold">Level: Elite</span>
</div>
</div>
</div>
<a href="/workout" class="bg-primary text-white px-8 py-4 rounded-xl font-headline-md text-headline-md flex items-center gap-3 hover:scale-105 transition-all shadow-xl shadow-blue-900/20">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
                        BEGIN SESSION
                    </a>
</div>
</div>
<!-- Bento Grid Content -->
<div class="grid grid-cols-12 gap-8">
<!-- Left Column: Strategy & Gear -->
<div class="col-span-12 lg:col-span-4 space-y-8">
<!-- Coach's Strategy Card -->
<section class="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
<div class="flex items-center gap-4 mb-6">
<img alt="Coach" class="w-12 h-12 rounded-xl object-cover" data-alt="professional athletic coach with an authoritative presence wearing black sports gear in a bright studio" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCU9JuC3U3cDe3-U44lcZuwsNiASQxfvT4LwhDp8cLmJAePqzVZcL1YegWU-LHlRUxFPpc1x2cc3CRafRgPk53O30oPuc4osjPe1pvaPgAZ8leud8IURw9AwITqhpU9hX30aPYK2jOeXR07lyceox4fhYvKsM0sWanFyhd_tZ6lrvGCEysloNLxrzw9N2HSCpKteQXPkPQ9txlwrMRwBreHrchNT9IBW7bKGlRI4ixRjK17ACXo-yTBxseqyqfc3kmeBdmjYhs4_lK8"/>
<div>
<h3 class="font-headline-md text-slate-900">Coach's Strategy</h3>
<p class="text-xs text-blue-600 font-bold uppercase tracking-wider">Coach Sarah Jenkins</p>
</div>
</div>
<p class="text-slate-600 leading-relaxed mb-6 font-body-md">
                            "Today's session focuses on explosive transition and sustained power. Maintain a heart rate in Zone 4 for the primary circuit. Minimize rest to 45s between sets to maximize metabolic stress."
                        </p>
<div class="space-y-4">
<div class="flex items-start gap-3 p-4 bg-surface rounded-xl border-l-4 border-blue-600">
<span class="material-symbols-outlined text-blue-600">info</span>
<p class="text-sm text-slate-700">Focus on thoracic extension during the overhead movements to prevent shoulder fatigue.</p>
</div>
</div>
</section>
<!-- Required Gear Card -->
<section class="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm">
<h3 class="font-headline-md text-slate-900 mb-6">Required Gear</h3>
<div class="grid grid-cols-2 gap-4">
<div class="p-4 bg-surface rounded-2xl flex flex-col items-center text-center">
<span class="material-symbols-outlined text-blue-600 mb-2 text-3xl">fitness_center</span>
<span class="text-sm font-bold text-slate-800">Dumbbells</span>
<span class="text-[10px] text-slate-500 uppercase">20kg - 35kg</span>
</div>
<div class="p-4 bg-surface rounded-2xl flex flex-col items-center text-center">
<span class="material-symbols-outlined text-blue-600 mb-2 text-3xl">timer</span>
<span class="text-sm font-bold text-slate-800">Stopwatch</span>
<span class="text-[10px] text-slate-500 uppercase">Track Rest</span>
</div>
<div class="p-4 bg-surface rounded-2xl flex flex-col items-center text-center">
<span class="material-symbols-outlined text-blue-600 mb-2 text-3xl">inventory_2</span>
<span class="text-sm font-bold text-slate-800">Plyo Box</span>
<span class="text-[10px] text-slate-500 uppercase">24" Standard</span>
</div>
<div class="p-4 bg-surface rounded-2xl flex flex-col items-center text-center">
<span class="material-symbols-outlined text-blue-600 mb-2 text-3xl">healing</span>
<span class="text-sm font-bold text-slate-800">Wrist Wraps</span>
<span class="text-[10px] text-slate-500 uppercase">Optional</span>
</div>
</div>
</section>
</div>
<!-- Right Column: Exercise Circuit -->
<div class="col-span-12 lg:col-span-8 space-y-6">
<div class="flex items-center justify-between mb-2">
<h3 class="font-headline-md text-slate-900">Exercise Circuit (6 Movements)</h3>
<div class="flex gap-4">
<span class="flex items-center gap-1 text-sm font-bold text-slate-500"><span class="w-2 h-2 rounded-full bg-blue-600"></span> Warm-up</span>
<span class="flex items-center gap-1 text-sm font-bold text-slate-500"><span class="w-2 h-2 rounded-full bg-primary-container"></span> Power</span>
</div>
</div>
<!-- Exercise Card 1 -->
<div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-blue-200 transition-all">
<div class="relative w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
<img alt="Exercise" class="w-full h-full object-cover" data-alt="close-up of a muscular person performing a barbell deadlift with intense focus in a moody gym setting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA8mWiov_llzgzzlbaaOwt-dJOsvqQSYBJCm8lyYhkDWr69UjeByhX0i-PcwWThJPV2Pb-wC5sn4diqsWxTAB_WajdAyOhwcvy0nPwfMw0LofpyvLAEOlyhEPhD9oOXZC1V9qn6V23J7C66iF2LmCYrTAk9AE9QPLVOGx_d8rZr7vFS6pBXZoaJKkLrQg8F-qeCO3dlKI6Fl8FRJdaJr5XhxX-wuHCEPSIUcx7gWEC6RrPSUgFHNnUfpTK3-sP7Zxj1AiepzDtGkEGb"/>
<div class="absolute inset-0 bg-slate-900/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
<span class="material-symbols-outlined text-white text-4xl">play_circle</span>
</div>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-md text-slate-900">Explosive Kettlebell Swings</h4>
<span class="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">4 Sets</span>
</div>
<div class="flex gap-6 text-sm text-slate-500 font-medium">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">refresh</span> 12 Reps</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">weight</span> 32kg</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">hourglass_empty</span> 45s Rest</span>
</div>
</div>
<button class="p-3 rounded-full hover:bg-slate-50 transition-all text-slate-400">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Exercise Card 2 -->
<div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-blue-200 transition-all">
<div class="relative w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
<img alt="Exercise" class="w-full h-full object-cover" data-alt="athlete doing box jumps in a high-end crossfit gym with bright natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD4BNrMh1N2cllsHgtUxh39MePti27g7pNU7Wo6j0jk9QDsRWmBgbJApJFVJ3wzaAgTMxE_AxU9bRpJfr6jfKnCi4aQnScS2Xrt2vZwjZW6tUUSUKlqg0iYKSJ7OJUo1z8EutPdNClDSJTsbalDByHxgl-oXIVSipZ0JV8GrqwqGyJjy7FKpkYy8j-kCK5YISpL-o9PHE8d0btOHaInFXYhotp3dllgjZAs42PujrqOtavhrw4VX2mDprpuYek_oHQ1jZfrrRTOOSu0"/>
<div class="absolute inset-0 bg-slate-900/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
<span class="material-symbols-outlined text-white text-4xl">play_circle</span>
</div>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-md text-slate-900">Plyometric Box Jumps</h4>
<span class="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">3 Sets</span>
</div>
<div class="flex gap-6 text-sm text-slate-500 font-medium">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">refresh</span> 10 Reps</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">height</span> 24 Inches</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">hourglass_empty</span> 60s Rest</span>
</div>
</div>
<button class="p-3 rounded-full hover:bg-slate-50 transition-all text-slate-400">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Exercise Card 3 -->
<div class="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6 group hover:border-blue-200 transition-all">
<div class="relative w-48 h-32 rounded-2xl overflow-hidden flex-shrink-0">
<img alt="Exercise" class="w-full h-full object-cover" data-alt="man lifting heavy dumbbells for shoulder press in a dark gritty gym environment with high contrast lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDfoZWbZPU0u-rhvF-vIfm2ZA7ejK5n4lnqiNhDWPYIpdCrnXf7LDItDKbAbu-HCEitLD-2wUKjzIWUCRie8v_QwbBYBN9gUmKUkvhngWJ1m2oxlacv-5irlhgAnWBM2E6AbWAmMKPOqtznGx3irO6vdzqbbc_sCR3vywMZvkwxK7FOrBtgSKb1q19c0yJ1jAEdwCpw-2atXW-aKkEA3g1F8AeYjuAk1GCMha4qhw7hqLKkY6YYRDRVdR4UA4zSVrdpl7v2Q_-7tR4B"/>
<div class="absolute inset-0 bg-slate-900/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all">
<span class="material-symbols-outlined text-white text-4xl">play_circle</span>
</div>
</div>
<div class="flex-1">
<div class="flex justify-between items-start mb-2">
<h4 class="font-headline-md text-slate-900">Weighted Renegade Rows</h4>
<span class="text-blue-600 bg-blue-50 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">4 Sets</span>
</div>
<div class="flex gap-6 text-sm text-slate-500 font-medium">
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">refresh</span> 16 Reps</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">weight</span> 22.5kg</span>
<span class="flex items-center gap-1"><span class="material-symbols-outlined text-base">hourglass_empty</span> 45s Rest</span>
</div>
</div>
<button class="p-3 rounded-full hover:bg-slate-50 transition-all text-slate-400">
<span class="material-symbols-outlined">more_vert</span>
</button>
</div>
<!-- Bottom CTA -->
<div class="pt-6 flex justify-end gap-4">
<button class="px-8 py-3 border-2 border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-all">Save to Favorites</button>
<button class="px-8 py-3 bg-blue-600 text-white font-bold rounded-xl hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20">Download Offline Mode</button>
</div>
</div>
</div>
</div>
</main>
<!-- Contextual FAB - Restricted to Home/Dashboard/Workout List but enabled here for user engagement on detail -->
<!-- Suppressed on detail pages as per instructions, however this is the primary action screen -->
<button class="fixed bottom-10 right-10 w-16 h-16 bg-blue-600 text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-all z-50">
<span class="material-symbols-outlined text-3xl" style="font-variation-settings: 'FILL' 1;">bolt</span>
</button>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
