import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Summary() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background font-body-md text-on-background">
<!-- SideNavBar -->
<aside class="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-950 py-6 z-50">
<div class="px-6 mb-8">
<h1 class="text-2xl font-black italic tracking-tighter text-blue-600 dark:text-blue-500 font-lexend">FORGEAI</h1>
<p class="text-[10px] font-bold tracking-widest text-slate-400 uppercase mt-1">PERFORMANCE TRACKING</p>
</div>
<nav class="flex-1 space-y-1 px-3">
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/dashboard">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-lexend">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-blue-600 dark:text-blue-400 font-bold bg-blue-50/50 dark:bg-blue-900/10 border-r-4 border-blue-600 transition-all active:scale-98 duration-200" href="/workout">
<span class="material-symbols-outlined">fitness_center</span>
<span class="font-lexend">Workouts</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/progress">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-lexend">Analytics</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/workout-detail">
<span class="material-symbols-outlined">restaurant</span>
<span class="font-lexend">Nutrition</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/quests">
<span class="material-symbols-outlined">groups</span>
<span class="font-lexend">Community</span>
</a>
</nav>
<div class="px-3 mt-auto pt-6 space-y-1">
<a href="/workout-detail" class="w-full bg-primary-container text-white py-3 rounded-xl font-bold font-lexend mb-4 shadow-lg shadow-blue-200 active:scale-95 transition-transform flex items-center justify-center">
                Start Workout
            </a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all" href="/settings">
<span class="material-symbols-outlined">settings</span>
<span class="font-lexend">Settings</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 font-medium hover:bg-slate-50 dark:hover:bg-slate-900 hover:text-blue-600 transition-all" href="/chat">
<span class="material-symbols-outlined">help</span>
<span class="font-lexend">Support</span>
</a>
</div>
</aside>
<!-- TopAppBar -->
<header class="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] h-16 z-40 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-4 lg:px-8"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center bg-surface-container rounded-full px-4 py-1.5 w-96">
<span class="material-symbols-outlined text-outline">search</span>
<input class="bg-transparent border-none focus:ring-0 text-sm w-full font-body-md ml-2" placeholder="Search activities..." type="text"/>
</div>
<div class="flex items-center gap-4">
<button class="p-2 text-slate-500 hover:bg-slate-50 rounded-full transition-all">
<span class="material-symbols-outlined">notifications_active</span>
</button>
<div class="flex items-center gap-3 pl-4 border-l border-slate-100">
<div class="text-right">
<p class="text-sm font-bold text-slate-900 font-lexend">Alex Rivers</p>
<p class="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Elite Member</p>
</div>
<span class="material-symbols-outlined text-slate-700 text-3xl">account_circle</span>
</div>
</div>
</header>
<!-- Main Canvas -->
<main class="ml-0 lg:ml-64 pt-16 min-h-screen pb-20 lg:pb-0">
<div class="p-4 lg:p-8 max-w-[1440px] mx-auto">
<!-- Header Section -->
<div class="flex justify-between items-end mb-8">
<div>
<nav class="flex gap-2 text-label-sm text-slate-400 mb-2">
<span>Workouts</span>
<span>/</span>
<span class="text-primary font-bold">Summary</span>
</nav>
<h2 class="font-display-lg text-on-surface">Upper Body Power Phase 2</h2>
<p class="text-body-md text-secondary mt-1">October 24, 2023 • 08:45 AM - 10:12 AM</p>
</div>
<div class="flex gap-3">
<button class="px-6 py-2.5 rounded-lg border border-outline text-on-surface font-bold font-lexend hover:bg-surface-container transition-all flex items-center gap-2">
<span class="material-symbols-outlined text-lg">share</span>
                        Share
                    </button>
<button class="px-6 py-2.5 rounded-lg bg-primary-container text-white font-bold font-lexend shadow-md hover:opacity-90 transition-all flex items-center gap-2">
<span class="material-symbols-outlined text-lg">download</span>
                        Export PDF
                    </button>
<a href="/dashboard" class="px-6 py-2.5 rounded-lg bg-primary text-white font-bold font-lexend shadow-md hover:opacity-90 transition-all flex items-center gap-2">
<span class="material-symbols-outlined text-lg">check_circle</span>
                        Done
                    </a>
</div>
</div>
<!-- Bento Grid Content -->
<div class="grid grid-cols-12 gap-6">
<!-- Performance Metrics (Top Row) -->
<div class="col-span-12 grid grid-cols-4 gap-6">
<div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-1">
<span class="text-label-sm text-secondary uppercase tracking-widest font-bold">Duration</span>
<div class="flex items-baseline gap-2 mt-2">
<span class="font-display-lg text-primary">01:27:14</span>
</div>
<div class="mt-4 w-full h-1 bg-primary/10 rounded-full">
<div class="w-full h-full bg-primary rounded-full"></div>
</div>
</div>
<div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-1">
<span class="text-label-sm text-secondary uppercase tracking-widest font-bold">Total Volume</span>
<div class="flex items-baseline gap-2 mt-2">
<span class="font-display-lg text-primary">14,250</span>
<span class="text-body-md text-secondary">kg</span>
</div>
<div class="flex items-center gap-1 text-tertiary font-bold text-label-sm mt-4">
<span class="material-symbols-outlined text-sm">trending_up</span>
                            +12% vs last week
                        </div>
</div>
<div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-1">
<span class="text-label-sm text-secondary uppercase tracking-widest font-bold">Calories Burnt</span>
<div class="flex items-baseline gap-2 mt-2">
<span class="font-display-lg text-primary">842</span>
<span class="text-body-md text-secondary">kcal</span>
</div>
<div class="mt-4 w-full h-1 bg-primary/10 rounded-full">
<div class="w-3/4 h-full bg-primary rounded-full"></div>
</div>
</div>
<div class="bg-white p-6 rounded-xl border border-slate-100 shadow-sm flex flex-col gap-1">
<span class="text-label-sm text-secondary uppercase tracking-widest font-bold">Avg Heart Rate</span>
<div class="flex items-baseline gap-2 mt-2">
<span class="font-display-lg text-primary">142</span>
<span class="text-body-md text-secondary">bpm</span>
</div>
<div class="flex items-center gap-1 text-on-error-container font-bold text-label-sm mt-4">
<span class="material-symbols-outlined text-sm">monitor_heart</span>
                            Peak: 178 bpm
                        </div>
</div>
</div>
<!-- Heart Rate Zones Chart (Middle Left) -->
<div class="col-span-8 bg-white p-8 rounded-xl border border-slate-100 shadow-sm">
<div class="flex justify-between items-center mb-8">
<h3 class="font-headline-md text-on-surface">Heart Rate Zones</h3>
<div class="flex gap-4">
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-blue-600"></div>
<span class="text-label-sm text-secondary">Anaerobic</span>
</div>
<div class="flex items-center gap-2">
<div class="w-3 h-3 rounded-full bg-blue-400"></div>
<span class="text-label-sm text-secondary">Aerobic</span>
</div>
</div>
</div>
<div class="flex items-end justify-between h-48 gap-3">
<!-- Chart Bars -->
<div class="flex-1 bg-blue-100/30 rounded-t-lg relative group h-[40%] hover:h-[45%] transition-all duration-300">
<div class="absolute -top-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 bg-slate-900 text-white text-[10px] px-2 py-1 rounded">Zone 1</div>
</div>
<div class="flex-1 bg-blue-200/40 rounded-t-lg relative group h-[65%] hover:h-[70%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-400/60 rounded-t-lg relative group h-[85%] hover:h-[90%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-600 rounded-t-lg relative group h-[100%] hover:h-[105%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-400/60 rounded-t-lg relative group h-[75%] hover:h-[80%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-200/40 rounded-t-lg relative group h-[50%] hover:h-[55%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-100/30 rounded-t-lg relative group h-[30%] hover:h-[35%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-200/40 rounded-t-lg relative group h-[55%] hover:h-[60%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-400/60 rounded-t-lg relative group h-[80%] hover:h-[85%] transition-all duration-300"></div>
<div class="flex-1 bg-blue-600 rounded-t-lg relative group h-[95%] hover:h-[100%] transition-all duration-300"></div>
</div>
<div class="flex justify-between mt-4 text-label-sm text-slate-400 font-bold uppercase tracking-tighter">
<span>Start</span>
<span>15m</span>
<span>30m</span>
<span>45m</span>
<span>60m</span>
<span>75m</span>
<span>Finish</span>
</div>
</div>
<!-- Coach's Feedback (Middle Right) -->
<div class="col-span-4 bg-primary text-white p-8 rounded-xl shadow-xl flex flex-col relative overflow-hidden">
<div class="absolute -right-8 -top-8 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
<div class="relative z-10">
<div class="flex items-center gap-3 mb-6">
<span class="material-symbols-outlined text-3xl">smart_toy</span>
<h3 class="font-headline-md">AI Coach Feedback</h3>
</div>
<p class="font-body-lg mb-6 leading-relaxed">
                            "Excellent progressive overload today, Alex. Your volume on Bench Press increased by 5kg while maintaining heart rate stability. Consider increasing rest by 30s in the final set to optimize peak power output."
                        </p>
<div class="bg-white/10 p-4 rounded-lg border border-white/20 backdrop-blur-sm">
<p class="text-label-sm uppercase tracking-widest font-bold opacity-80 mb-2">Focus for next session</p>
<div class="flex items-center gap-2">
<span class="material-symbols-outlined text-tertiary-fixed text-lg">bolt</span>
<span class="font-lexend font-bold text-lg">Explosive Tempo Control</span>
</div>
</div>
</div>
</div>
<!-- Intensity Map (Bottom Left) -->
<div class="col-span-7 bg-white p-8 rounded-xl border border-slate-100 shadow-sm h-[400px] flex flex-col">
<div class="flex justify-between items-center mb-6">
<h3 class="font-headline-md text-on-surface">Intensity Heatmap</h3>
<div class="px-3 py-1 bg-surface-container rounded-full text-label-sm text-secondary font-bold">Muscular Fatigue Analysis</div>
</div>
<div class="flex-1 bg-slate-50 rounded-xl relative overflow-hidden flex items-center justify-center">
<img alt="Workout focus area" class="absolute inset-0 w-full h-full object-cover opacity-10" data-alt="Abstract heat map overlay on a human muscular anatomy diagram showing high intensity areas in chest and triceps with blue and red gradients" src="https://lh3.googleusercontent.com/aida-public/AB6AXuA9DPwAfcxk_GFFlbMKvEjDeYWvaUePzai_1SffhxWcid0xBtUJltnzQMScsqNTSAKE7VGN16c507DETKoYfoa2JRIjVNe35ofqDk2oiTCm4OkfsLwaz3YjhRKXWgpJNIL2WW0NaNOm0BFN7nteHsPHZZwVJVabxkYqHLL9Og5JHpS765X5R2OgjzmDCioO0hlFE3cWr09IdJCzml0KlTxkRNycADCPfit2UuloqbBrnl6TvIEGPnXrr9vadQT540R9N1Pfmc7wcFAx"/>
<!-- Muscle Map Placeholder -->
<div class="relative w-full h-full flex items-center justify-center">
<div class="grid grid-cols-4 grid-rows-3 gap-4 w-full h-full p-8 opacity-80">
<div class="bg-blue-100 rounded-lg border-2 border-blue-200"></div>
<div class="bg-blue-600 rounded-lg border-2 border-blue-700 shadow-lg shadow-blue-400/50"></div>
<div class="bg-blue-400 rounded-lg border-2 border-blue-500"></div>
<div class="bg-blue-100 rounded-lg border-2 border-blue-200"></div>
<div class="bg-blue-500 rounded-lg border-2 border-blue-600 shadow-lg shadow-blue-400/50"></div>
<div class="bg-blue-900 rounded-lg border-2 border-blue-950 shadow-lg shadow-blue-600/50"></div>
<div class="bg-blue-800 rounded-lg border-2 border-blue-900 shadow-lg shadow-blue-600/50"></div>
<div class="bg-blue-400 rounded-lg border-2 border-blue-500"></div>
<div class="bg-blue-200 rounded-lg border-2 border-blue-300"></div>
<div class="bg-blue-100 rounded-lg border-2 border-blue-200"></div>
<div class="bg-blue-200 rounded-lg border-2 border-blue-300"></div>
<div class="bg-blue-100 rounded-lg border-2 border-blue-200"></div>
</div>
<div class="absolute bg-white/90 backdrop-blur shadow-xl border border-blue-100 p-3 rounded-lg flex items-center gap-3">
<div class="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold">98%</div>
<div>
<p class="text-xs font-bold text-slate-900">Peak Activation</p>
<p class="text-[10px] text-slate-500">Pectoralis Major</p>
</div>
</div>
</div>
</div>
</div>
<!-- Exercise Breakdown (Bottom Right) -->
<div class="col-span-5 bg-white p-8 rounded-xl border border-slate-100 shadow-sm flex flex-col">
<h3 class="font-headline-md text-on-surface mb-6">Top Exercises</h3>
<div class="space-y-4">
<div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl group hover:bg-blue-50 transition-colors cursor-default">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-sm font-lexend font-bold text-primary">01</div>
<div>
<p class="font-bold text-on-surface">Barbell Bench Press</p>
<p class="text-label-sm text-secondary">5 Sets • 8-10 Reps</p>
</div>
</div>
<div class="text-right">
<p class="font-bold text-primary">100kg</p>
<p class="text-[10px] text-tertiary font-bold uppercase">+2.5kg PR</p>
</div>
</div>
<div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl group hover:bg-blue-50 transition-colors cursor-default">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-sm font-lexend font-bold text-primary">02</div>
<div>
<p class="font-bold text-on-surface">Weighted Pull-ups</p>
<p class="text-label-sm text-secondary">4 Sets • 12 Reps</p>
</div>
</div>
<div class="text-right">
<p class="font-bold text-primary">+15kg</p>
<p class="text-[10px] text-secondary font-bold uppercase">Steady</p>
</div>
</div>
<div class="flex items-center justify-between p-4 bg-slate-50 rounded-xl group hover:bg-blue-50 transition-colors cursor-default">
<div class="flex items-center gap-4">
<div class="w-12 h-12 bg-white rounded-lg flex items-center justify-center border border-slate-100 shadow-sm font-lexend font-bold text-primary">03</div>
<div>
<p class="font-bold text-on-surface">Overhead Press</p>
<p class="text-label-sm text-secondary">3 Sets • 10 Reps</p>
</div>
</div>
<div class="text-right">
<p class="font-bold text-primary">60kg</p>
<p class="text-[10px] text-secondary font-bold uppercase">Steady</p>
</div>
</div>
</div>
<button class="mt-6 w-full py-3 text-primary font-bold font-lexend hover:bg-blue-50 rounded-lg transition-all flex items-center justify-center gap-2">
                        View All Exercises
                        <span class="material-symbols-outlined">arrow_forward</span>
</button>
</div>
</div>
</div>
</main>
<!-- FAB Overlay -->
<button class="fixed bottom-8 right-8 w-16 h-16 bg-primary shadow-2xl shadow-blue-600/40 rounded-full flex items-center justify-center text-white active:scale-95 transition-transform group z-50">
<span class="material-symbols-outlined text-3xl group-hover:rotate-90 transition-transform">add</span>
</button>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
