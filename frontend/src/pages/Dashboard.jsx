import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Dashboard() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background text-on-surface min-h-screen pb-24 lg:pb-8">
<!-- TopAppBar -->
<header class="bg-white/80 dark:bg-zinc-950/80 backdrop-blur-md fixed top-0 w-full z-50 border-b border-zinc-100 dark:border-zinc-800"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex justify-between items-center h-16 px-4 md:px-6 max-w-7xl mx-auto">
<div class="flex items-center gap-3">
<div class="relative">
<img alt="User profile" class="w-10 h-10 rounded-full object-cover border-2 border-primary" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCwsIZ1aIR63KgNx99Zod2C0Xf0M0_NjxrmBbqW2H1WSPxOUWft9-4sufltFoHKJuZB8KgkhUtiuyRXTJYhUFdZjJHam2iw97bLZ3Yu1rZKrVpDjsjlA3C4U2XtPR_cUkpwIfGlNtWKHOFOw9lLzZ7E-TmVBDSA5yjACqTw4JEKbVXN-t5GDxtTVCX8iThRtBVbYtyCyBiiZw45syKVleEEk6ldkg_TxXqVJL-fgY-WtJ2AZaEsqNE2oB7uzVbdldpltiqfqHFOYUXM"/>
<span class="absolute -bottom-1 -right-1 bg-primary text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-white">Lvl 24</span>
</div>
<h1 class="font-lexend font-bold tracking-tight text-2xl italic text-blue-600 dark:text-blue-500">FORGEAI</h1>
</div>
<!-- Desktop Nav - hidden on mobile -->
<nav class="hidden lg:flex items-center gap-8 absolute left-1/2 -translate-x-1/2">
<a class="font-lexend text-sm font-bold text-primary flex items-center gap-2" href="/dashboard">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">dashboard</span>
                DASHBOARD
            </a>
<a class="font-lexend text-sm font-bold text-outline hover:text-primary transition-colors flex items-center gap-2" href="/aicoach">
<span class="material-symbols-outlined text-[20px]">psychology</span>
                COACH
            </a>
<a class="font-lexend text-sm font-bold text-outline hover:text-primary transition-colors flex items-center gap-2" href="/progress">
<span class="material-symbols-outlined text-[20px]">insights</span>
                PROGRESS
            </a>
<a class="font-lexend text-sm font-bold text-outline hover:text-primary transition-colors flex items-center gap-2" href="/leaderboard">
<span class="material-symbols-outlined text-[20px]">leaderboard</span>
                LEADERBOARD
            </a>
</nav>
<div class="flex items-center gap-2 md:gap-4">
<div class="flex items-center gap-1 bg-orange-50 px-3 py-1 rounded-full text-orange-600">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
<span class="font-lexend font-bold text-sm">12</span>
</div>
<button class="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-zinc-50 transition-colors">
<span class="material-symbols-outlined text-zinc-500">notifications</span>
</button>
</div>
</div>
</header>
<main class="mt-20 md:mt-24 px-4 md:px-margin max-w-7xl mx-auto">
<!-- Gamification Header Section -->
<section class="mb-md">
<div class="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
<div class="w-full lg:max-w-md">
<div class="flex justify-between items-end mb-xs">
<span class="font-lexend text-xl md:text-headline-md font-bold text-primary">Mastery Rank II</span>
<span class="font-label-sm text-label-sm text-outline uppercase tracking-widest">2,450 / 3,000 XP</span>
</div>
<div class="h-3 w-full bg-surface-container rounded-full overflow-hidden">
<div class="h-full bg-primary w-[81%] rounded-full shadow-[0_0_12px_rgba(0,62,199,0.4)]"></div>
</div>
</div>
<div class="flex gap-gutter overflow-x-auto pb-2 w-full lg:w-auto -mx-4 px-4 lg:mx-0 lg:px-0 scrollbar-hide">
<div class="flex-shrink-0 bg-white border border-zinc-100 p-sm rounded-xl flex items-center gap-3 shadow-sm min-w-[160px]">
<div class="w-10 h-10 rounded-full bg-yellow-50 flex items-center justify-center text-yellow-600">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">emoji_events</span>
</div>
<div>
<p class="font-label-sm text-[10px] text-outline uppercase">Daily Goal</p>
<p class="font-lexend font-bold text-body-md">85%</p>
</div>
</div>
<div class="flex-shrink-0 bg-white border border-zinc-100 p-sm rounded-xl flex items-center gap-3 shadow-sm min-w-[160px]">
<div class="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">stars</span>
</div>
<div>
<p class="font-label-sm text-[10px] text-outline uppercase">Achievements</p>
<p class="font-lexend font-bold text-body-md">14/20</p>
</div>
</div>
</div>
</div>
</section>
<!-- Bento Grid Layout -->
<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-gutter">
<!-- Main Stats & Challenge Column -->
<div class="lg:col-span-8 flex flex-col gap-gutter">
<div class="grid grid-cols-1 md:grid-cols-2 gap-gutter">
<!-- Progress Ring Card -->
<div class="bg-white p-md rounded-xl border border-zinc-100 shadow-sm flex flex-col items-center justify-center text-center">
<h3 class="font-lexend font-bold text-body-lg text-on-surface mb-md self-start">Daily Energy</h3>
<div class="relative w-40 h-40">
<svg class="w-full h-full transform -rotate-90">
<circle class="text-blue-50" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-width="12"></circle>
<circle class="text-primary" cx="80" cy="80" fill="transparent" r="70" stroke="currentColor" stroke-dasharray="440" stroke-dashoffset="110" stroke-linecap="round" stroke-width="12"></circle>
</svg>
<div class="absolute inset-0 flex flex-col items-center justify-center">
<span class="font-lexend font-bold text-display-lg">75%</span>
<span class="font-label-sm text-outline">Target</span>
</div>
</div>
<div class="grid grid-cols-2 gap-md w-full mt-md">
<div class="text-left">
<span class="font-label-sm text-outline uppercase">Burned</span>
<p class="font-lexend font-bold text-headline-md">1,240 <span class="text-body-md font-normal text-outline">kcal</span></p>
</div>
<div class="text-left border-l border-zinc-100 pl-md">
<span class="font-label-sm text-outline uppercase">Active</span>
<p class="font-lexend font-bold text-headline-md">45 <span class="text-body-md font-normal text-outline">min</span></p>
</div>
</div>
</div>
<!-- Weekly Challenge Card -->
<div class="bg-primary-container p-md rounded-xl text-white relative overflow-hidden flex flex-col">
<div class="relative z-10">
<div class="flex justify-between items-start mb-md">
<div>
<span class="inline-block bg-white/20 px-2 py-1 rounded text-[10px] font-bold uppercase tracking-wider mb-xs">Featured Event</span>
<h3 class="font-lexend font-bold text-headline-md">Peak Performance</h3>
</div>
<span class="material-symbols-outlined text-3xl opacity-80">timer</span>
</div>
<p class="font-body-md text-on-primary-container opacity-90 mb-lg">Complete 5 high-intensity sessions this week to earn the 'Turbo' badge and 500 XP.</p>
<div class="flex items-center gap-4 mb-md">
<div class="flex -space-x-3">
<img alt="User 1" class="w-8 h-8 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCytH6r6GnWnfcCaAQSJD7Uu9H594k_ZND6diHAyaJearHcxlPefpq8cUWrIMDbugCSa6Mm1h7jiq0PeGE3C2wU_suzDIrwszgEvXWvqhHP-k6aNABMoWtlEg6hY7etNThDPujpuCNdrzkOqhAE9nPQNS2oVIIO6-4-b-XeouiREfJ0koeV6aPEvF8IGpakemS90-jR9OhjGJ_ahPIesOEBJBtX4XGo1khOh2OnIwWOPjv3JvW7dePCABNsDLVKpW0sLahwxbOGHmQ8"/>
<img alt="User 2" class="w-8 h-8 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuC-ZutO44UQgCQhKzvJv5EoiEb0HacCQMxck5S4jyWNeoZkjxo3JLmJdAfx_6-n5oDbdkFfCBMyP5aZkZkKkdFAgcppmeJcc5PG68t3bSGlBQ-jTeZxJpRfX6urTX_Lo8DzFcYIuTEa_k96UQLEJlBNKB7iH1BEb833-8NO6WZJBumx391fgRklpyH6K5LpmzM_nmXAr115aHOEAO5IgARbj0qL3u0ITYAQgf6vGvk8c0ouAKwGiuQC_v1M1mnVcU_oB1q2n9OBLg39"/>
<img alt="User 3" class="w-8 h-8 rounded-full border-2 border-primary-container object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAl48SSHMYs1IsgR-ocNuTzR5VUh_7iTGqq-0vsrmSbIMwDFguuv_C9EPAlVtJGkHiOSFfqePexRLbDIX0KdjBMKGDTgMgNeFXQqgEHVQcw977SCWVvK5Pkv1v8b0oApEYTfDWZHFw5OlniNuPwM-UrINCq8Z_BhRIzHCYtbWkAdLAYAcj9-iD-fk0baE0nLbKY8Lxi2_e-PNwW9KVUlrobiaWRg2acs6WnoG4_jfGANOFFFynhn_c7elulCMCZrFNyySE0NYP4gcCH"/>
<div class="w-8 h-8 rounded-full bg-white/20 border-2 border-primary-container flex items-center justify-center text-[10px] font-bold">+12</div>
</div>
<span class="text-label-sm font-lexend opacity-80 text-white">Competing now</span>
</div>
</div>
<button class="mt-auto w-full bg-white text-primary font-lexend font-bold py-3 rounded-xl transition-transform active:scale-95 shadow-md">JOIN CHALLENGE</button>
<!-- Decorative background element -->
<div class="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl"></div>
</div>
</div>
<!-- Recent Activity / Workout Log -->
<div class="bg-white rounded-xl border border-zinc-100 p-md shadow-sm">
<div class="flex justify-between items-center mb-md">
<h3 class="font-lexend font-bold text-body-lg">Recent Workouts</h3>
<button class="text-primary font-label-sm font-bold hover:underline">VIEW ALL</button>
</div>
<div class="space-y-gutter">
<div class="flex items-center justify-between p-sm hover:bg-zinc-50 rounded-xl transition-colors cursor-pointer group border border-transparent hover:border-zinc-100">
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-xl bg-blue-50 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined">fitness_center</span>
</div>
<div>
<p class="font-lexend font-bold text-body-md">Hypertrophy Upper A</p>
<p class="font-label-sm text-outline">Yesterday • 65 min • 420 kcal</p>
</div>
</div>
<div class="flex items-center gap-2">
<span class="hidden sm:inline-block bg-blue-50 text-blue-600 px-2 py-1 rounded text-[10px] font-bold uppercase">+45 XP</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
</div>
</div>
<div class="flex items-center justify-between p-sm hover:bg-zinc-50 rounded-xl transition-colors cursor-pointer group border border-transparent hover:border-zinc-100">
<div class="flex items-center gap-md">
<div class="w-12 h-12 rounded-xl bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined">directions_run</span>
</div>
<div>
<p class="font-lexend font-bold text-body-md">Morning Zone 2 Run</p>
<p class="font-label-sm text-outline">2 days ago • 45 min • 580 kcal</p>
</div>
</div>
<div class="flex items-center gap-2">
<span class="hidden sm:inline-block bg-blue-50 text-blue-600 px-2 py-1 rounded text-[10px] font-bold uppercase">+30 XP</span>
<span class="material-symbols-outlined text-outline group-hover:text-primary transition-colors">chevron_right</span>
</div>
</div>
</div>
</div>
</div>
<!-- Side Rail -->
<div class="md:col-span-2 lg:col-span-4 space-y-gutter">
<!-- Coaching Card -->
<div class="bg-zinc-950 text-white p-md rounded-xl border border-zinc-800 shadow-xl lg:sticky lg:top-24">
<div class="flex items-center gap-3 mb-md">
<div class="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center">
<span class="material-symbols-outlined text-white">psychology</span>
</div>
<div>
<h3 class="font-lexend font-bold text-body-md leading-none">Forge Coach</h3>
<span class="text-[10px] text-zinc-400 flex items-center gap-1">
<span class="w-1.5 h-1.5 bg-blue-500 rounded-full animate-pulse"></span> AI ANALYZING
                        </span>
</div>
</div>
<div class="bg-zinc-900/50 p-sm rounded-lg border border-zinc-800 mb-md">
<p class="text-body-md italic text-zinc-300">"Your recovery is currently at 92%. Today is an ideal day for a PR attempt on squats."</p>
</div>
<div class="space-y-sm">
<div class="flex justify-between items-center text-label-sm">
<span class="text-zinc-400">Recovery Score</span>
<span class="text-blue-400">Optimal</span>
</div>
<div class="h-1.5 w-full bg-zinc-800 rounded-full overflow-hidden">
<div class="h-full bg-blue-500 w-[92%]"></div>
</div>
</div>
<a href="/aicoach" class="mt-md w-full border border-zinc-700 hover:bg-zinc-800 py-3 rounded-xl font-lexend font-bold text-sm transition-colors flex items-center justify-center">TALK TO COACH</a>
</div>
<!-- Quick Stats / Achievement Chips -->
<div class="bg-white p-md rounded-xl border border-zinc-100 shadow-sm">
<h3 class="font-lexend font-bold text-body-lg mb-md">Insights</h3>
<div class="flex flex-wrap gap-2 mb-md">
<span class="bg-blue-50 text-primary px-3 py-1.5 rounded-full text-[12px] font-lexend font-bold">HIIT</span>
<span class="bg-blue-50 text-primary px-3 py-1.5 rounded-full text-[12px] font-lexend font-bold">Powerlifting</span>
<span class="bg-zinc-100 text-outline px-3 py-1.5 rounded-full text-[12px] font-lexend font-bold">Yoga</span>
</div>
<div class="space-y-md">
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-primary">insights</span>
<div>
<p class="text-label-sm text-outline">VO2 Max Trend</p>
<p class="font-lexend font-bold text-body-lg">+2.4% <span class="text-[10px] text-emerald-500 uppercase tracking-tighter">Improving</span></p>
</div>
</div>
<div class="flex items-center gap-3">
<span class="material-symbols-outlined text-primary">favorite</span>
<div>
<p class="text-label-sm text-outline">Avg Resting HR</p>
<p class="font-lexend font-bold text-body-lg">54 <span class="text-body-md font-normal text-outline">bpm</span></p>
</div>
</div>
</div>
</div>
<!-- FAB - Full width on mobile/sidebar, adjusted for layout -->
<a href="/workout-detail" class="w-full bg-primary text-white p-md rounded-xl font-lexend font-black flex items-center justify-center gap-2 shadow-lg shadow-primary/20 active:scale-95 transition-transform">
<span class="material-symbols-outlined">add_circle</span>
                LOG WORKOUT
            </a>
</div>
</div>
</main>
<!-- BottomNavBar - Hidden on desktop (lg:hidden) -->
<nav class="lg:hidden fixed bottom-0 left-0 w-full bg-white dark:bg-zinc-950 flex justify-around items-center h-20 px-4 pb-safe border-t border-zinc-100 dark:border-zinc-800 z-50 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] hidden !hidden">
<a class="flex flex-col items-center justify-center text-blue-600 dark:text-blue-400 bg-blue-50/50 dark:bg-blue-900/20 rounded-xl px-3 py-1.5 active:scale-90 transition-transform duration-200" href="/dashboard">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">dashboard</span>
<span class="font-lexend text-[10px] font-semibold uppercase tracking-wider mt-1">Dashboard</span>
</a>
<a class="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 px-3 py-1.5 hover:text-blue-500 dark:hover:text-blue-400 transition-colors" href="/aicoach">
<span class="material-symbols-outlined">psychology</span>
<span class="font-lexend text-[10px] font-semibold uppercase tracking-wider mt-1">Coach</span>
</a>
<a class="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 px-3 py-1.5 hover:text-blue-500 dark:hover:text-blue-400 transition-colors" href="/progress">
<span class="material-symbols-outlined">insights</span>
<span class="font-lexend text-[10px] font-semibold uppercase tracking-wider mt-1">Progress</span>
</a>
<a class="flex flex-col items-center justify-center text-zinc-400 dark:text-zinc-600 px-3 py-1.5 hover:text-blue-500 dark:hover:text-blue-400 transition-colors" href="/leaderboard">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-lexend text-[10px] font-semibold uppercase tracking-wider mt-1">Leaderboard</span>
</a>
</nav>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
