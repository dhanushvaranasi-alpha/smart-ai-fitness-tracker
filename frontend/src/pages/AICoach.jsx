import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function AICoach() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background text-on-background font-body-md pb-24 md:pb-0">
<!-- TopAppBar -->
<header class="bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center px-6 h-16 w-full sticky top-0 z-40"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="max-w-6xl mx-auto w-full flex justify-between items-center">
<div class="flex items-center gap-3">
<div class="w-8 h-8 rounded-full overflow-hidden bg-surface-container">
<img alt="User Profile" class="w-full h-full object-cover" data-alt="Close up portrait of a fit young woman with a determined expression in athletic wear, soft natural lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBYthU8H4V4C3bwvDTGtKv_0bg1si4WkJKxWYhNaNCSSGLdCCTJ9-rXGphMozBaA2rwvMa5AnLJdS3W-GOt7dcSIGO3QLXPHwWqFxrnoRm72jrgAH20yjR-aDniOA4UXP0Q2_c2NV2IG2ilV4ynXh0wGHTH5Z78pfuuo2E7aGKPEaRwEamN1nSdG3NtUxflnBC_Y6R1ZXuf_CW2lAy1dlml4lOQC46DBFzV3DPJ9fNXyjkiuVZVVsA2TGA2Nq_OYMPgcH7UkRB7P-Gj"/>
</div>
<span class="font-lexend font-bold tracking-tight text-2xl italic text-blue-600 dark:text-blue-500">FORGEAI</span>
</div>
<div class="flex items-center gap-4">
<!-- Desktop Nav (Hidden on Mobile) -->
<nav class="hidden md:flex items-center gap-6 mr-6">
<a class="text-blue-600 dark:text-blue-400 font-bold flex items-center gap-1" href="/aicoach">
<span class="material-symbols-outlined text-[20px]" style="font-variation-settings: 'FILL' 1;">psychology</span>
<span class="text-sm">Coach</span>
</a>
<a class="text-slate-500 hover:text-primary transition-colors flex items-center gap-1" href="/dashboard">
<span class="material-symbols-outlined text-[20px]">grid_view</span>
<span class="text-sm">Dashboard</span>
</a>
<a class="text-slate-500 hover:text-primary transition-colors flex items-center gap-1" href="/progress">
<span class="material-symbols-outlined text-[20px]">insights</span>
<span class="text-sm">History</span>
</a>
</nav>
<button class="text-blue-600 dark:text-blue-400 hover:opacity-80 transition-opacity active:scale-95 transition-transform">
<span class="material-symbols-outlined">settings</span>
</button>
</div>
</div>
</header>
<main class="max-w-6xl mx-auto px-4 md:px-margin py-md">
<div class="grid grid-cols-1 lg:grid-cols-12 gap-md items-start">
<!-- Left Column: Main Dashboard (8 cols on large screens) -->
<div class="lg:col-span-8 space-y-md">
<!-- Safety Notice -->
<section class="bg-error-container/20 border border-error/10 rounded-xl p-md flex gap-sm">
<span class="material-symbols-outlined text-error flex-shrink-0" style="font-variation-settings: 'FILL' 1;">warning</span>
<div>
<h2 class="font-headline-md text-body-md font-bold text-error mb-xs">Safety Notice</h2>
<p class="font-body-md text-label-sm text-on-error-container"><span class="font-lexend font-black italic text-blue-600">FORGEAI</span> provides personalized suggestions based on data patterns. Consult with a healthcare provider before beginning any new regimen.</p>
</div>
</section>
<!-- User Profile Context (Small Badge Row) -->
<div class="flex gap-sm overflow-x-auto hide-scrollbar">
<div class="flex-shrink-0 flex items-center gap-xs bg-surface-container-high px-sm py-xs rounded-full">
<span class="material-symbols-outlined text-[18px]">person</span>
<span class="text-label-sm whitespace-nowrap">Active Athlete</span>
</div>
<div class="flex-shrink-0 flex items-center gap-xs bg-surface-container-high px-sm py-xs rounded-full">
<span class="material-symbols-outlined text-[18px]">trending_up</span>
<span class="text-label-sm whitespace-nowrap">Goal: Muscle Gain</span>
</div>
<div class="flex-shrink-0 flex items-center gap-xs bg-surface-container-high px-sm py-xs rounded-full">
<span class="material-symbols-outlined text-[18px]">history</span>
<span class="text-label-sm whitespace-nowrap">Streak: 12 Days</span>
</div>
</div>
<!-- AI Hero Suggestion -->
<section class="relative overflow-hidden rounded-xl bg-primary p-md text-on-primary shadow-lg">
<div class="absolute -right-12 -top-12 w-48 h-48 bg-primary-container rounded-full blur-3xl opacity-50"></div>
<div class="relative z-10 space-y-sm">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-on-primary" style="font-variation-settings: 'FILL' 1;">psychology</span>
<h1 class="font-headline-md text-headline-md">Daily Insight</h1>
</div>
<p class="font-body-md text-body-lg font-medium max-w-2xl">
                            "Your resting heart rate dropped by 3bpm this week. Your recovery capacity is peaking—today is the ideal day for a high-intensity session."
                        </p>
<div class="flex flex-wrap items-center gap-sm pt-sm">
<a href="/workout-detail" class="bg-white text-primary font-lexend font-bold px-md py-sm rounded-lg hover:opacity-90 active:scale-95 transition-all">
                                View Plan
                            </a>
<button class="border border-white/30 text-white font-lexend font-medium px-md py-sm rounded-lg hover:bg-white/10 active:scale-95 transition-all">
                                Maybe Later
                            </button>
</div>
</div>
</section>
<!-- Recommendation Bento Grid -->
<div class="grid grid-cols-1 md:grid-cols-2 gap-md">
<!-- Nutrition Card -->
<div class="bg-white border border-slate-100 rounded-xl p-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
<div class="space-y-sm">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-tertiary" style="font-variation-settings: 'FILL' 1;">restaurant</span>
<span class="bg-tertiary/10 text-tertiary px-xs py-1 rounded text-[10px] font-bold uppercase tracking-widest">Nutrition</span>
</div>
<h3 class="font-headline-md text-body-lg text-on-background">Post-Workout Fuel</h3>
<p class="text-label-sm text-secondary">Based on your 600kcal burn this morning, I recommend a 30g protein shake with complex carbs to replenish glycogen.</p>
</div>
<div class="mt-md pt-md border-t border-slate-50 flex items-center justify-between group cursor-pointer">
<span class="text-label-sm font-bold text-primary">Recipe Inside</span>
<span class="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
</div>
</div>
<!-- Activity Card -->
<div class="bg-white border border-slate-100 rounded-xl p-md flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
<div class="space-y-sm">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-blue-500" style="font-variation-settings: 'FILL' 1;">fitness_center</span>
<span class="bg-blue-500/10 text-blue-500 px-xs py-1 rounded text-[10px] font-bold uppercase tracking-widest">Training</span>
</div>
<h3 class="font-headline-md text-body-lg text-on-background">Focus: Lower Body</h3>
<p class="text-label-sm text-secondary">Your training volume for legs has been low for 4 days. Let's aim for a hypertrophy-focused squat session.</p>
</div>
<a href="/workout-detail" class="mt-md pt-md border-t border-slate-50 flex items-center justify-between group">
<span class="text-label-sm font-bold text-primary">Start Workout</span>
<span class="material-symbols-outlined text-primary group-hover:translate-x-1 transition-transform">arrow_forward</span>
</a>
</div>
</div>
<!-- Chat Prompt (Centered on Desktop) -->
<div class="bg-white border border-slate-200 rounded-full p-sm flex items-center gap-sm shadow-sm focus-within:ring-2 focus-within:ring-primary/20 transition-all">
<div class="w-8 h-8 rounded-full bg-primary flex-shrink-0 flex items-center justify-center">
<span class="material-symbols-outlined text-white text-[18px]" style="font-variation-settings: 'FILL' 1;">psychology</span>
</div>
<input class="flex-1 bg-transparent border-none focus:ring-0 text-body-md placeholder:text-slate-400" placeholder="Ask FORGEAI anything..." type="text"/>
<button class="bg-primary text-white w-10 h-10 rounded-full flex-shrink-0 flex items-center justify-center hover:bg-primary-container transition-colors">
<span class="material-symbols-outlined">send</span>
</button>
</div>
</div>
<!-- Right Column: Context/Secondary Info (4 cols on large screens) -->
<aside class="lg:col-span-4 space-y-md">
<!-- Sleep Card (Responsive: Side column on desktop) -->
<div class="bg-white border border-slate-100 rounded-xl overflow-hidden shadow-sm">
<div class="aspect-video lg:aspect-video w-full bg-slate-100">
<img alt="Person sleeping peacefully" class="w-full h-full object-cover" data-alt="Quiet moody bedroom with soft blue evening light, person sleeping deeply under clean white linens, cinematic atmosphere" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAb_GYMhO-99lGKiIrdL659zdezGkMFkTyajCOdTrXJvyhdK1lfdG3wgujQye6Jhlx8MZdwOcB_XWUcskhEVww-yerO_Bx-dZCI796WMCrbofEPPRllCQDwo6ETiA5tigp5YWY-fOtQfF2uKxnbPkhs-EDPwwH5vUXw1N3k34UwE_1j5QcU7jVpRKr31l_95GO9uqCE3edqQdkrbHSzsN-q9AGfd9oC3erGQqUUu2NYZ1iS_aNQawKwwkKKzm_e-qHEV_M1oiB3uN6R"/>
</div>
<div class="p-md space-y-sm">
<div class="flex justify-between items-start">
<span class="material-symbols-outlined text-indigo-500" style="font-variation-settings: 'FILL' 1;">bedtime</span>
<span class="bg-indigo-500/10 text-indigo-500 px-xs py-1 rounded text-[10px] font-bold uppercase tracking-widest">Sleep AI</span>
</div>
<h3 class="font-headline-md text-body-lg text-on-background">Sleep Debt Warning</h3>
<p class="text-label-sm text-secondary">You've averaged 5.5 hours over the last 3 nights. Aim for an 8-hour window tonight to reset your CNS.</p>
<div class="pt-xs">
<div class="bg-indigo-50 px-sm py-xs rounded-lg border border-indigo-100 flex justify-between items-center">
<p class="text-[10px] text-indigo-600 font-bold uppercase">Optimal Bedtime</p>
<p class="text-body-md font-bold text-indigo-900">10:30 PM</p>
</div>
</div>
</div>
</div>
<!-- Desktop Only: Upcoming Events or Stats -->
<div class="hidden lg:block bg-surface-container-low border border-slate-200 rounded-xl p-md">
<h4 class="font-lexend font-bold text-sm mb-sm text-secondary uppercase tracking-wider">Quick Stats</h4>
<div class="space-y-sm">
<div class="flex justify-between items-center p-xs">
<span class="text-label-sm">Active Calories</span>
<span class="text-body-md font-bold">1,420 kcal</span>
</div>
<div class="flex justify-between items-center p-xs border-t border-slate-100">
<span class="text-label-sm">Hydration</span>
<span class="text-body-md font-bold">2.4 / 3.5 L</span>
</div>
</div>
</div>
</aside>
</div>
</main>
<!-- BottomNavBar (Only Visible on Mobile) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-md border-t border-slate-100 dark:border-slate-800 flex justify-around items-center h-20 px-4 pb-4 shadow-[0_-4px_20px_rgba(0,0,0,0.05)] hidden !hidden">
<a class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-500 transition-colors active:scale-90" href="/dashboard">
<span class="material-symbols-outlined">grid_view</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Dashboard</span>
</a>
<a class="flex flex-col items-center justify-center text-blue-600 dark:text-blue-400 font-bold active:scale-90" href="#">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">psychology</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Coach</span>
</a>
<a class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-500 transition-colors active:scale-90" href="#">
<span class="material-symbols-outlined">insights</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">History</span>
</a>
<a class="flex flex-col items-center justify-center text-slate-400 dark:text-slate-500 hover:text-blue-500 transition-colors active:scale-90" href="#">
<span class="material-symbols-outlined">person</span>
<span class="font-lexend text-[10px] font-medium tracking-wide">Profile</span>
</a>
</nav>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
