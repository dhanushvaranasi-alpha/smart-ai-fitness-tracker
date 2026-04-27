import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function ActiveWorkout() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background font-body-md text-on-background min-h-screen">
<!-- SideNavBar -->
<nav class="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 bg-white py-6 z-50 font-lexend tracking-tight">
<div class="px-6 mb-10">
<h1 class="text-2xl font-black italic tracking-tighter text-blue-600">FORGEAI</h1>
<p class="text-[10px] font-bold tracking-[0.2em] text-slate-400 mt-1">PERFORMANCE TRACKING</p>
</div>
<div class="flex-1 space-y-1 px-3">
<a class="flex items-center gap-3 px-3 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all rounded-lg" href="/dashboard">
<span class="material-symbols-outlined">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center gap-3 px-3 py-3 text-blue-600 font-bold bg-blue-50/50 border-r-4 border-blue-600 transition-all" href="/workout">
<span class="material-symbols-outlined active-pill" style="font-variation-settings: 'FILL' 1;">fitness_center</span>
<span>Workouts</span>
</a>
<a class="flex items-center gap-3 px-3 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all rounded-lg" href="/progress">
<span class="material-symbols-outlined">leaderboard</span>
<span>Analytics</span>
</a>
<a class="flex items-center gap-3 px-3 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all rounded-lg" href="/workout-detail">
<span class="material-symbols-outlined">restaurant</span>
<span>Nutrition</span>
</a>
<a class="flex items-center gap-3 px-3 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all rounded-lg" href="/quests">
<span class="material-symbols-outlined">groups</span>
<span>Community</span>
</a>
</div>
<div class="px-6 mb-6">
<a href="/workout-detail" class="w-full bg-primary-container text-white font-bold py-3 rounded-xl shadow-lg shadow-blue-200 active:scale-95 duration-200 flex items-center justify-center">
                Start Workout
            </a>
</div>
<div class="mt-auto border-t border-slate-50 pt-4 px-3 space-y-1">
<a class="flex items-center gap-3 px-3 py-2 text-slate-500 font-medium hover:bg-slate-50 transition-all rounded-lg" href="/settings">
<span class="material-symbols-outlined">settings</span>
<span>Settings</span>
</a>
<a class="flex items-center gap-3 px-3 py-2 text-slate-500 font-medium hover:bg-slate-50 transition-all rounded-lg" href="/chat">
<span class="material-symbols-outlined">help</span>
<span>Support</span>
</a>
</div>
</nav>
<!-- TopAppBar -->
<header class="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] h-16 z-40 bg-white/80 backdrop-blur-md border-b border-slate-100 flex justify-between items-center px-4 lg:px-8 font-lexend"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-4">
<div class="relative group">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 group-focus-within:text-blue-600">search</span>
<input class="pl-10 pr-4 py-2 bg-surface-container-low border-none rounded-lg w-64 focus:ring-2 focus:ring-blue-600/20 text-sm outline-none transition-all" placeholder="Search exercises..." type="text"/>
</div>
</div>
<div class="flex items-center gap-6">
<button class="relative text-slate-500 hover:text-blue-600 transition-all">
<span class="material-symbols-outlined">notifications_active</span>
<span class="absolute top-0 right-0 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
</button>
<div class="flex items-center gap-3">
<span class="text-sm font-bold text-slate-900">Alex Forge</span>
<span class="material-symbols-outlined text-3xl text-slate-400">account_circle</span>
</div>
</div>
</header>
<!-- Main Content Canvas -->
<main class="ml-0 lg:ml-64 pt-16 min-h-screen pb-20 lg:pb-0">
<div class="p-4 lg:p-8 max-w-[1440px] mx-auto">
<!-- Workout Header Stats -->
<div class="flex flex-wrap items-end justify-between gap-6 mb-8">
<div>
<div class="flex items-center gap-3 mb-2">
<span class="bg-blue-100 text-blue-700 px-3 py-1 rounded-full font-label-sm uppercase tracking-wider">Session Active</span>
<div class="flex items-center gap-2">
<span class="w-3 h-3 bg-blue-600 rounded-full animate-pulse"></span>
<span class="font-lexend font-bold text-blue-600">Live Tracking</span>
</div>
</div>
<h2 class="font-display-xl text-slate-900">Hypertrophy Block: Pull A</h2>
<p class="font-body-lg text-slate-500">Targeting Upper Back and Posterior Deltoids</p>
</div>
<!-- Large Timer Component -->
<div class="bg-white rounded-2xl p-6 shadow-sm border border-slate-100 flex items-center gap-8 min-w-[400px]">
<div class="flex flex-col">
<span class="font-label-sm text-slate-400 uppercase tracking-widest mb-1">Workout Time</span>
<span class="font-display-lg text-slate-900 tabular-nums">00:42:18</span>
</div>
<div class="w-[1px] h-12 bg-slate-100"></div>
<div class="flex flex-col">
<span class="font-label-sm text-slate-400 uppercase tracking-widest mb-1">Rest Timer</span>
<div class="flex items-baseline gap-1">
<span class="font-display-lg text-blue-600 tabular-nums">01:12</span>
<span class="font-label-sm text-blue-400">/ 01:30</span>
</div>
</div>
<button class="ml-auto w-12 h-12 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center hover:bg-blue-100 transition-colors">
<span class="material-symbols-outlined">restart_alt</span>
</button>
</div>
</div>
<!-- Bento Grid Content -->
<div class="grid grid-cols-12 gap-6">
<!-- Left Column: Current Exercise Info -->
<div class="col-span-12 lg:col-span-8 space-y-6">
<!-- Exercise Media Card -->
<div class="bg-white rounded-3xl overflow-hidden shadow-sm border border-slate-100 relative group">
<div class="aspect-video w-full bg-slate-900 relative">
<img alt="Bodybuilder performing heavy rows" class="w-full h-full object-cover opacity-80" data-alt="Close-up of a muscular person performing heavy barbell bent-over rows in a gritty industrial gym with moody spotlights and chalk dust" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAs5AlktR0l4UQ2-965-yvQcm2CAOuufu7YN0DpIOm0qerD4yAXb84a1LDQaadfqo2bQXbeC81WqGAbGd4gCVALCb_mufLLCAVi_lYLrO7-iG_hs43YJBRI6dFDzWgY_qwQ6V8Sdo9JFYSQljzrtaNUHcGIdztuWJ70lMSXk1e7dxc5x7hcFxh8NfPKf3j9avj2nWhg9Q7g4cYTwxpmaCvBlOdjwpk0ow4RAp159GEWFL_17LjlobnbPqlZmBTjRQ0-QmQHnuJwHNKA"/>
<div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent"></div>
<!-- Overlay Info -->
<div class="absolute bottom-0 left-0 p-8 w-full flex justify-between items-end">
<div>
<h3 class="font-display-lg text-white mb-2">Barbell Bent-Over Row</h3>
<div class="flex gap-4">
<div class="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
<p class="text-[10px] text-white/60 uppercase font-bold">Primary Muscle</p>
<p class="text-white font-bold">Latissimus Dorsi</p>
</div>
<div class="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20">
<p class="text-[10px] text-white/60 uppercase font-bold">Secondary</p>
<p class="text-white font-bold">Rhomboids, Biceps</p>
</div>
</div>
</div>
<button class="w-14 h-14 bg-white text-blue-600 rounded-full flex items-center justify-center shadow-2xl scale-110 hover:scale-125 transition-transform">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">play_arrow</span>
</button>
</div>
</div>
</div>
<!-- Set Logger Table -->
<div class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
<div class="flex justify-between items-center mb-6">
<h4 class="font-headline-md text-slate-900">Set Log</h4>
<div class="flex gap-2">
<button class="bg-slate-50 text-slate-600 px-4 py-2 rounded-lg font-bold text-sm hover:bg-slate-100 transition-colors">Add Set</button>
<button class="bg-blue-600 text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-blue-700 transition-colors shadow-lg shadow-blue-100">Finish Exercise</button>
</div>
</div>
<div class="overflow-hidden">
<table class="w-full">
<thead>
<tr class="text-left border-b border-slate-50">
<th class="pb-4 font-label-sm text-slate-400 uppercase tracking-widest">Set</th>
<th class="pb-4 font-label-sm text-slate-400 uppercase tracking-widest">Weight (kg)</th>
<th class="pb-4 font-label-sm text-slate-400 uppercase tracking-widest">Reps</th>
<th class="pb-4 font-label-sm text-slate-400 uppercase tracking-widest">RPE</th>
<th class="pb-4 font-label-sm text-slate-400 uppercase tracking-widest text-right">Status</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-50">
<!-- Set Row 1 (Completed) -->
<tr class="group">
<td class="py-5 font-lexend font-bold text-slate-900">1</td>
<td class="py-5">
<input class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600/20 text-center" type="text" value="80.0"/>
</td>
<td class="py-5">
<input class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600/20 text-center" type="text" value="12"/>
</td>
<td class="py-5">
<select class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600/20">
<option>7</option>
<option selected="">8</option>
<option>9</option>
</select>
</td>
<td class="py-5 text-right">
<span class="bg-tertiary/10 text-tertiary px-3 py-1 rounded-full font-label-sm">Completed</span>
</td>
</tr>
<!-- Set Row 2 (Current) -->
<tr class="bg-blue-50/30">
<td class="py-5 font-lexend font-bold text-blue-600">2</td>
<td class="py-5">
<input class="w-20 bg-white border-2 border-blue-200 rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600 text-center" placeholder="85.0" type="text"/>
</td>
<td class="py-5">
<input class="w-20 bg-white border-2 border-blue-200 rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600 text-center" placeholder="10" type="text"/>
</td>
<td class="py-5">
<select class="w-20 bg-white border-2 border-blue-200 rounded-lg px-3 py-2 text-slate-900 font-bold focus:ring-2 focus:ring-blue-600">
<option>-</option>
<option>8</option>
<option>9</option>
</select>
</td>
<td class="py-5 text-right">
<button class="bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center hover:bg-blue-700 transition-colors ml-auto shadow-md">
<span class="material-symbols-outlined">check</span>
</button>
</td>
</tr>
<!-- Set Row 3 (Upcoming) -->
<tr class="opacity-50">
<td class="py-5 font-lexend font-bold text-slate-400">3</td>
<td class="py-5">
<input class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2 text-center" disabled="" placeholder="--" type="text"/>
</td>
<td class="py-5">
<input class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2 text-center" disabled="" placeholder="--" type="text"/>
</td>
<td class="py-5">
<select class="w-20 bg-slate-50 border-none rounded-lg px-3 py-2" disabled=""></select>
</td>
<td class="py-5 text-right">
<span class="material-symbols-outlined text-slate-300">lock</span>
</td>
</tr>
</tbody>
</table>
</div>
</div>
</div>
<!-- Right Column: Contextual Performance Metrics -->
<div class="col-span-12 lg:col-span-4 space-y-6">
<!-- Performance Comparison Card -->
<div class="bg-white rounded-3xl p-8 shadow-sm border border-slate-100">
<h4 class="font-headline-md text-slate-900 mb-6">Target vs. Peak</h4>
<div class="space-y-8">
<!-- Comparison Ring 1 -->
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-slate-400 uppercase tracking-widest mb-1">Max Weight (1RM)</span>
<span class="text-3xl font-black text-slate-900">115.0 <span class="text-sm font-normal text-slate-400">kg</span></span>
<span class="text-xs text-tertiary font-bold mt-1">▲ 5.2% from last month</span>
</div>
<div class="relative w-20 h-20">
<svg class="w-full h-full" viewbox="0 0 36 36">
<path class="stroke-slate-100 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke-width="3"></path>
<path class="stroke-blue-600 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke-dasharray="85, 100" stroke-linecap="round" stroke-width="3"></path>
</svg>
<div class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-blue-600">85%</div>
</div>
</div>
<div class="h-[1px] bg-slate-50"></div>
<!-- Comparison Ring 2 -->
<div class="flex items-center justify-between">
<div class="flex flex-col">
<span class="font-label-sm text-slate-400 uppercase tracking-widest mb-1">Vol. Intensity</span>
<span class="text-3xl font-black text-slate-900">2,480 <span class="text-sm font-normal text-slate-400">kg</span></span>
<span class="text-xs text-slate-400 mt-1">Target: 3,000 kg</span>
</div>
<div class="relative w-20 h-20">
<svg class="w-full h-full" viewbox="0 0 36 36">
<path class="stroke-slate-100 fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke-width="3"></path>
<path class="stroke-tertiary fill-none" d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831" stroke-dasharray="62, 100" stroke-linecap="round" stroke-width="3"></path>
</svg>
<div class="absolute inset-0 flex items-center justify-center text-[10px] font-black text-tertiary">62%</div>
</div>
</div>
</div>
</div>
<!-- Heart Rate/Bio Metrics -->
<div class="bg-primary-container rounded-3xl p-8 text-white relative overflow-hidden">
<!-- Decorative mesh background -->
<div class="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full -mr-16 -mt-16 blur-2xl"></div>
<div class="relative z-10">
<div class="flex items-center gap-2 mb-6">
<span class="w-2 h-2 bg-red-400 rounded-full animate-ping"></span>
<span class="font-label-sm uppercase tracking-widest">Live Bio-Telemetry</span>
</div>
<div class="flex items-end gap-3 mb-4">
<span class="text-5xl font-black tracking-tighter">142</span>
<span class="text-blue-200 font-bold pb-2">BPM</span>
</div>
<div class="flex flex-col gap-2">
<div class="flex justify-between text-xs font-bold text-blue-200">
<span>Fat Burn Zone</span>
<span>Zone 3</span>
</div>
<div class="w-full h-1.5 bg-blue-900/40 rounded-full">
<div class="w-3/4 h-full bg-white rounded-full"></div>
</div>
</div>
</div>
</div>
<!-- Next Exercise Preview -->
<div class="bg-white rounded-3xl p-6 shadow-sm border border-slate-100">
<p class="font-label-sm text-slate-400 uppercase tracking-widest mb-4">Next Exercise</p>
<div class="flex items-center gap-4">
<div class="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0 bg-slate-100">
<img alt="Pull ups demonstration" class="w-full h-full object-cover" data-alt="Overhead view of an athlete performing wide grip pull-ups on a black metal bar with chalk on hands" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDc39FVpH9NeDmXBJFlFIUfENgcZ6yK6ELZHTUrNlqRAfMVsUv_EsA8XgPhlSZh12HNuWEqyr4kX-gKn5aq3Mboqh7yWzu1RkGtor2EAc1dTxtVHagdNBiK_2sVbZccHbQOtNCv18RDzbQfybRKGe_Jvk7jnIwRQXTlHCntmp8nE-DU1gZ34Me9dPH7z1MKN5P_5XZQHOVGTxeL5_IIFo9gsIWvBQeQHPE_6IIxef2nL8CBpxonuv2bTx8A1AetLQRtsCcwhvTbYspX"/>
</div>
<div>
<h5 class="font-bold text-slate-900">Weighted Pull-ups</h5>
<p class="text-sm text-slate-500">4 Sets • 8-10 Reps</p>
</div>
<button class="ml-auto text-slate-300 hover:text-blue-600">
<span class="material-symbols-outlined">chevron_right</span>
</button>
</div>
</div>
</div>
</div>
<!-- Footer Controls -->
<div class="fixed bottom-8 left-1/2 -translate-x-1/2 flex items-center gap-4 bg-white/90 backdrop-blur-xl px-8 py-4 rounded-2xl shadow-2xl border border-slate-100 z-50">
<button class="flex items-center gap-2 px-6 py-3 rounded-xl bg-slate-900 text-white font-bold hover:bg-slate-800 transition-colors">
<span class="material-symbols-outlined">skip_previous</span>
                    Prev
                </button>
<div class="w-[1px] h-8 bg-slate-200 mx-2"></div>
<a href="/summary" class="flex flex-col items-center justify-center w-14 h-14 rounded-full bg-error text-white shadow-lg shadow-error/20 hover:scale-105 active:scale-95 transition-all">
<span class="material-symbols-outlined">stop</span>
</a>
<div class="w-[1px] h-8 bg-slate-200 mx-2"></div>
<button class="flex items-center gap-2 px-6 py-3 rounded-xl bg-primary text-white font-bold hover:bg-blue-700 transition-colors">
                    Next
                    <span class="material-symbols-outlined">skip_next</span>
</button>
</div>
</div>
</main>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
