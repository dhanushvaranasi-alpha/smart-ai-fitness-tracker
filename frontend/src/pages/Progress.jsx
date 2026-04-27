import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Progress() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="font-body-md text-on-surface bg-surface-bright min-h-screen">
<!-- Desktop Sidebar / Mobile Nav Shell -->
<aside class="hidden lg:flex flex-col w-64 fixed h-screen left-0 top-0 bg-white border-r border-slate-100 z-50">
<div class="p-6 h-16 flex items-center mb-md">
<span class="font-lexend font-black italic text-blue-600 tracking-tighter text-2xl uppercase">ForgeAi</span>
</div>
<nav class="flex-1 px-4 space-y-2">
<a class="flex items-center gap-3 p-md rounded-xl text-slate-400 hover:bg-slate-50 transition-colors" href="/dashboard">
<span class="material-symbols-outlined">grid_view</span>
<span class="font-lexend font-medium">Dashboard</span>
</a>
<a class="flex items-center gap-3 p-md rounded-xl text-slate-400 hover:bg-slate-50 transition-colors" href="/aicoach">
<span class="material-symbols-outlined">psychology</span>
<span class="font-lexend font-medium">Coach</span>
</a>
<a class="flex items-center gap-3 p-md rounded-xl bg-blue-50 text-blue-600" href="/progress">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">insights</span>
<span class="font-lexend font-medium">History</span>
</a>
<a class="flex items-center gap-3 p-md rounded-xl text-slate-400 hover:bg-slate-50 transition-colors" href="/settings">
<span class="material-symbols-outlined">person</span>
<span class="font-lexend font-medium">Profile</span>
</a>
</nav>
<div class="p-6 border-t border-slate-100">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-slate-200 overflow-hidden shrink-0">
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Onz6JrWpKrWz82LlU3nazvEZ7icEqT5D5CGz-XwWsbbmse_uAqSE4-11S2423aNxkEjtCbNUTDK0bLnx2o5IdaZ1sBFnzKt38BJKw8rfaakeHT-yuuRLT6-EwjOGBFMI3xc4ut06QWynB_yaa51PZwb_dNcadFt3neWfPP-e5tnyFc6cqGyPCzs8cUsztt2nXQHBxr52k4vpwMQ1cNpiNEexerV-Ke-eiSo1BvUV-cfJEUIvv1zuKcGmpqvF1XiFeTIDtW9ixPdB"/>
</div>
<div class="truncate">
<p class="font-bold text-sm truncate">Alex Johnson</p>
<p class="text-xs text-outline truncate">Pro Member</p>
</div>
</div>
</div>
</aside>
<!-- Mobile Top Bar -->
<header class="lg:hidden fixed top-0 left-0 w-full z-50 bg-white border-b border-slate-100 flex justify-between items-center px-6 h-16"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-full bg-slate-200 overflow-hidden">
<img alt="User Profile" class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuB4Onz6JrWpKrWz82LlU3nazvEZ7icEqT5D5CGz-XwWsbbmse_uAqSE4-11S2423aNxkEjtCbNUTDK0bLnx2o5IdaZ1sBFnzKt38BJKw8rfaakeHT-yuuRLT6-EwjOGBFMI3xc4ut06QWynB_yaa51PZwb_dNcadFt3neWfPP-e5tnyFc6cqGyPCzs8cUsztt2nXQHBxr52k4vpwMQ1cNpiNEexerV-Ke-eiSo1BvUV-cfJEUIvv1zuKcGmpqvF1XiFeTIDtW9ixPdB"/>
</div>
<span class="font-lexend font-black italic text-blue-600 tracking-tighter text-lg uppercase">ForgeAi</span>
</div>
<button class="hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined text-slate-400">settings</span>
</button>
</header>
<!-- Main Content Area -->
<main class="ml-0 lg:ml-64 pt-20 lg:pt-10 pb-32 lg:pb-10 px-4 md:px-10 lg:px-16 max-w-[1400px]">
<!-- Header Section -->
<section class="mb-lg flex flex-col md:flex-row md:items-end md:justify-between gap-4">
<div>
<h1 class="font-display-lg text-display-lg text-on-background">Progress View</h1>
<p class="font-body-md text-on-secondary-container">Your momentum is building. Keep pushing.</p>
</div>
<div class="hidden md:flex gap-3">
<button class="px-md py-sm bg-white border border-slate-200 rounded-xl font-label-sm text-on-surface hover:bg-slate-50 transition-colors">Download Report</button>
<button class="px-md py-sm bg-primary text-white rounded-xl font-label-sm hover:opacity-90 transition-opacity">Share Progress</button>
</div>
</section>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-1 md:grid-cols-12 gap-gutter lg:gap-md">
<!-- Goal Progress Card -->
<div class="md:col-span-12 xl:col-span-8 bg-surface-container-lowest border border-slate-100 rounded-2xl p-md md:p-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
<div class="flex justify-between items-start mb-lg">
<div>
<span class="font-label-sm text-label-sm text-primary uppercase tracking-widest">Active Goal</span>
<h2 class="font-headline-md text-headline-md mt-1">Weight Transformation</h2>
</div>
<div class="bg-primary/10 px-sm py-xs rounded-full">
<span class="font-label-sm text-label-sm text-primary">75% Complete</span>
</div>
</div>
<div class="flex flex-col md:flex-row items-center gap-lg lg:gap-xl py-base">
<!-- Progress Ring -->
<div class="relative flex items-center justify-center shrink-0">
<svg class="w-48 h-48 md:w-56 md:h-56">
<circle class="text-slate-100" cx="50%" cy="50%" fill="transparent" r="80" stroke="currentColor" stroke-width="12"></circle>
<circle class="text-primary progress-ring-circle" cx="50%" cy="50%" fill="transparent" r="80" stroke="currentColor" stroke-dasharray="502.6" stroke-dashoffset="125.6" stroke-linecap="round" stroke-width="12"></circle>
</svg>
<div class="absolute flex flex-col items-center">
<span class="font-display-xl text-4xl md:text-5xl">75</span>
<span class="font-label-sm text-label-sm text-outline">PERCENT</span>
</div>
</div>
<!-- Stats Breakdown -->
<div class="flex-1 w-full space-y-lg">
<div>
<div class="flex justify-between mb-3">
<span class="font-body-md text-on-surface-variant">Current Weight</span>
<span class="font-body-md font-bold">82.5 kg</span>
</div>
<div class="h-3 bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-primary w-3/4 rounded-full"></div>
</div>
</div>
<div class="grid grid-cols-2 gap-gutter">
<div class="p-md bg-surface-container-low rounded-xl border border-slate-50">
<span class="font-label-sm text-label-sm text-outline block mb-1">STARTING</span>
<span class="font-headline-md text-headline-md">90.0 kg</span>
</div>
<div class="p-md bg-surface-container-low rounded-xl border border-slate-50">
<span class="font-label-sm text-label-sm text-outline block mb-1">TARGET</span>
<span class="font-headline-md text-headline-md">80.0 kg</span>
</div>
</div>
</div>
</div>
</div>
<!-- Recent Milestones -->
<div class="md:col-span-12 xl:col-span-4 bg-surface-container-lowest border border-slate-100 rounded-2xl p-md md:p-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)] flex flex-col">
<h3 class="font-headline-md text-headline-md mb-lg">Milestones</h3>
<div class="space-y-sm flex-1">
<div class="flex items-center gap-md p-md bg-surface-container-low border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
<div class="w-12 h-12 flex items-center justify-center bg-tertiary-container text-white rounded-full shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Consistency King</p>
<span class="font-label-sm text-label-sm text-on-secondary-container">14 Day Streak</span>
</div>
</div>
<div class="flex items-center gap-md p-md bg-surface-container-low border border-slate-100 rounded-xl hover:bg-slate-50 transition-colors cursor-pointer">
<div class="w-12 h-12 flex items-center justify-center bg-primary-container text-white rounded-full shrink-0">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">bolt</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Power Surge</p>
<span class="font-label-sm text-label-sm text-on-secondary-container">New PR in Deadlift</span>
</div>
</div>
<div class="flex items-center gap-md p-md opacity-50 bg-surface-container-low rounded-xl border border-dashed border-outline-variant">
<div class="w-12 h-12 flex items-center justify-center bg-slate-200 text-slate-400 rounded-full shrink-0">
<span class="material-symbols-outlined">lock</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Mountain Goat</p>
<span class="font-label-sm text-label-sm text-on-secondary-container">Complete 50km Elevation</span>
</div>
</div>
</div>
<button class="mt-lg w-full py-md text-primary font-label-sm uppercase tracking-widest hover:bg-primary/5 rounded-xl transition-colors border border-transparent hover:border-primary/20">
                View All Badges
            </button>
</div>
<!-- Weekly Activity Chart -->
<div class="md:col-span-12 lg:col-span-7 xl:col-span-7 bg-surface-container-lowest border border-slate-100 rounded-2xl p-md md:p-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
<div class="flex justify-between items-center mb-lg">
<h3 class="font-headline-md text-headline-md">Weekly Activity</h3>
<div class="flex gap-4">
<div class="flex items-center gap-2">
<span class="w-3 h-3 rounded-full bg-primary"></span>
<span class="font-label-sm text-label-sm text-outline">Intensity</span>
</div>
</div>
</div>
<div class="h-64 flex items-end justify-between gap-2 md:gap-4 pt-10">
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 40%;" title="40%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">MON</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 65%;" title="65%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">TUE</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 55%;" title="55%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">WED</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 90%;" title="90%"></div>
<span class="mt-4 font-label-sm text-primary font-bold text-[10px] md:text-xs">THU</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 35%;" title="35%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">FRI</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 75%;" title="75%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">SAT</span>
</div>
<div class="flex flex-col items-center flex-1">
<div class="w-full bg-primary-fixed hover:bg-primary transition-colors rounded-t-lg cursor-help" style="height: 20%;" title="20%"></div>
<span class="mt-4 font-label-sm text-outline text-[10px] md:text-xs">SUN</span>
</div>
</div>
</div>
<!-- Recent Activities List -->
<div class="md:col-span-12 lg:col-span-5 xl:col-span-5 bg-surface-container-lowest border border-slate-100 rounded-2xl p-md md:p-lg shadow-[0_4px_20px_rgba(0,0,0,0.03)]">
<div class="flex justify-between items-center mb-lg">
<h3 class="font-headline-md text-headline-md">Recent Activities</h3>
<button class="text-primary font-label-sm hover:underline">View All</button>
</div>
<div class="space-y-gutter">
<!-- Activity Item -->
<div class="flex items-center justify-between border-b border-slate-50 pb-gutter">
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary shrink-0">
<span class="material-symbols-outlined">directions_run</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Morning Trail Run</p>
<span class="font-label-sm text-label-sm text-outline">Today, 07:30 AM</span>
</div>
</div>
<div class="text-right">
<p class="font-body-md font-bold">5.2 km</p>
<span class="font-label-sm text-label-sm text-tertiary-container">+24 pts</span>
</div>
</div>
<!-- Activity Item -->
<div class="flex items-center justify-between border-b border-slate-50 pb-gutter">
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-xl bg-indigo-50 flex items-center justify-center text-indigo-600 shrink-0">
<span class="material-symbols-outlined">fitness_center</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Upper Body Strength</p>
<span class="font-label-sm text-label-sm text-outline">Yesterday, 06:15 PM</span>
</div>
</div>
<div class="text-right">
<p class="font-body-md font-bold">45 min</p>
<span class="font-label-sm text-label-sm text-tertiary-container">+18 pts</span>
</div>
</div>
<!-- Activity Item -->
<div class="flex items-center justify-between">
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 shrink-0">
<span class="material-symbols-outlined">self_improvement</span>
</div>
<div>
<p class="font-body-md font-bold leading-tight">Post-Workout Yoga</p>
<span class="font-label-sm text-label-sm text-outline">Sep 20, 08:00 AM</span>
</div>
</div>
<div class="text-right">
<p class="font-body-md font-bold">20 min</p>
<span class="font-label-sm text-label-sm text-tertiary-container">+10 pts</span>
</div>
</div>
</div>
</div>
</div>
</main>
<!-- Bottom Navigation (Mobile Only) -->
<nav class="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center h-20 px-4 pb-4 bg-white/80 backdrop-blur-md border-t border-slate-100 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] hidden !hidden">
<button class="flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors active:scale-90">
<span class="material-symbols-outlined">grid_view</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Dashboard</span>
</button>
<button class="flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors active:scale-90">
<span class="material-symbols-outlined">psychology</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Coach</span>
</button>
<button class="flex flex-col items-center justify-center text-blue-600 font-bold active:scale-90">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">insights</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">History</span>
</button>
<button class="flex flex-col items-center justify-center text-slate-400 hover:text-blue-500 transition-colors active:scale-90">
<span class="material-symbols-outlined">person</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Profile</span>
</button>
</nav>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
