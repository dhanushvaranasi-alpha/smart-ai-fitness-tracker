import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Quests() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background font-body-md text-on-background min-h-screen">
<!-- SideNavBar -->
<aside class="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 bg-white py-6 z-50">
<div class="px-6 mb-8">
<h1 class="text-2xl font-black italic tracking-tighter text-blue-600">FORGEAI</h1>
<p class="text-[10px] font-lexend font-bold tracking-[0.2em] text-slate-400 mt-1 uppercase">PERFORMANCE TRACKING</p>
</div>
<nav class="flex-1 space-y-1 px-3">
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-95 duration-200 rounded-lg" href="/dashboard">
<span class="material-symbols-outlined">dashboard</span>
<span class="font-lexend tracking-tight">Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-blue-600 font-bold bg-blue-50/50 border-r-4 border-blue-600 transition-all active:scale-95 duration-200" href="/workout">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">fitness_center</span>
<span class="font-lexend tracking-tight">Workouts</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-95 duration-200 rounded-lg" href="/progress">
<span class="material-symbols-outlined">leaderboard</span>
<span class="font-lexend tracking-tight">Analytics</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-95 duration-200 rounded-lg" href="/workout-detail">
<span class="material-symbols-outlined">restaurant</span>
<span class="font-lexend tracking-tight">Nutrition</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-95 duration-200 rounded-lg" href="/quests">
<span class="material-symbols-outlined">groups</span>
<span class="font-lexend tracking-tight">Community</span>
</a>
</nav>
<div class="px-3 mt-auto space-y-1 border-t border-slate-50 pt-6">
<button class="w-full mb-4 py-3 px-4 bg-primary text-white font-lexend font-bold rounded-xl shadow-lg shadow-blue-200 hover:bg-primary-container transition-all active:scale-95">
                Start Workout
            </button>
<a class="flex items-center gap-3 px-4 py-2 text-slate-500 font-medium hover:bg-slate-50 transition-all rounded-lg" href="/settings">
<span class="material-symbols-outlined">settings</span>
<span class="font-lexend tracking-tight">Settings</span>
</a>
<a class="flex items-center gap-3 px-4 py-2 text-slate-500 font-medium hover:bg-slate-50 transition-all rounded-lg" href="/chat">
<span class="material-symbols-outlined">help</span>
<span class="font-lexend tracking-tight">Support</span>
</a>
</div>
</aside>
<!-- TopAppBar -->
<header class="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] h-16 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-md flex justify-between items-center px-4 lg:px-8"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-4 flex-1">
<div class="relative w-full max-w-md">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
<input class="w-full pl-10 pr-4 py-2 bg-slate-50 border-none rounded-full text-body-md focus:ring-2 focus:ring-primary/20 transition-all" placeholder="Search challenges, users, or activities..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-all relative">
<span class="material-symbols-outlined">notifications_active</span>
<span class="absolute top-2 right-2 w-2 h-2 bg-error rounded-full border-2 border-white"></span>
</button>
<div class="h-8 w-[1px] bg-slate-100 mx-2"></div>
<div class="flex items-center gap-3">
<div class="text-right">
<p class="text-label-sm text-slate-900 font-bold">Alex Rivers</p>
<p class="text-[10px] text-slate-500">Lv. 42 Pro Athlete</p>
</div>
<div class="w-10 h-10 rounded-full bg-slate-200 border-2 border-primary/10 overflow-hidden">
<img class="w-full h-full object-cover" data-alt="close-up portrait of a professional athlete with a determined expression, natural lighting, sharp focus" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAtiBsxFyEdFi4Upu6wDs9drd5L7sc3EgcZY1IpwXoyeRD_GJLTYGdhHh5iGciPL8XkP6mzwgssfdRxOlFwYKcRv8TLz5RxVXxAUHlH_-7X38kpU4LOLnS_gsX4izuJQT1qP2pVX8Iv8y617u86PGoWTnkUQ3bywm1tk7vNHCi9Suw-TonyzrfoLE4jJf5MgyRd5Wa4Z0hRdJw95JMNiI2PgAER0qTHqSBi60znOoK_EAJH6WfqcBbLwt1DSYmsLxdpIX5v6lBoq9Lc"/>
</div>
</div>
</div>
</header>
<!-- Main Content Canvas -->
<main class="ml-0 lg:ml-64 pt-24 px-4 lg:px-8 pb-20 lg:pb-12 min-h-screen">
<div class="max-w-7xl mx-auto">
<!-- Hero Quest Section (Bento Style) -->
<section class="grid grid-cols-12 gap-6 mb-10">
<div class="col-span-12 lg:col-span-8 relative rounded-[2rem] overflow-hidden group min-h-[320px] shadow-xl shadow-blue-900/5">
<img class="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105" data-alt="vibrant image of a runner at dawn on a city bridge, electric blue and orange sky, high contrast, cinematic motion blur" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAE7-XI8qWdiyWt-7m1s0J_rDjqm2dIVhxRq-rrzeXcw8Rc-Dl288zU1_aNsxlgUm0g2AP1VThNlUGbwkQUWdf4FJkPPihLxUd51I-ztTaDRtBebPyaNBQ3zh70DZlBm4c1C_WdZCHG4d777djWa5vi2FhiIxiJK8F93kdpl6uCp9EG2sGOtp2KVWIZ7w_o9n9ugTvwDSixz7lPzBOoiLdx_grrKb7ghberAmt66j83yUMrt4Zgni4myJflEbzFwJBUIZPkCHp0KASq"/>
<div class="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent"></div>
<div class="absolute bottom-0 left-0 p-10 w-full flex justify-between items-end">
<div class="space-y-3">
<span class="inline-flex items-center px-3 py-1 bg-primary text-white text-[10px] font-black tracking-widest uppercase rounded-full mb-2">Special Event</span>
<h2 class="text-white font-display-xl leading-tight">Summer Solstice Sprint</h2>
<p class="text-slate-200 max-w-md font-body-md">Complete 50km of tracked running before the solstice ends. Earn the exclusive 'Solar Flare' digital badge and 5,000 XP.</p>
</div>
<div class="flex flex-col items-end gap-4">
<div class="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/20 text-center min-w-[120px]">
<p class="text-white/60 text-label-sm uppercase tracking-wider">Ends in</p>
<p class="text-white font-lexend text-2xl font-bold">14:22:05</p>
</div>
<button class="px-8 py-4 bg-white text-primary font-lexend font-bold rounded-xl hover:bg-blue-50 transition-all active:scale-95">Join Event</button>
</div>
</div>
</div>
<div class="col-span-12 lg:col-span-4 flex flex-col gap-6">
<div class="flex-1 bg-white p-6 rounded-[2rem] border border-slate-100 flex flex-col justify-between">
<div>
<div class="flex justify-between items-start mb-4">
<div class="w-12 h-12 rounded-2xl bg-tertiary-fixed-dim/20 flex items-center justify-center text-tertiary">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">emoji_events</span>
</div>
<span class="text-label-sm text-slate-400 font-bold uppercase tracking-widest">Global Rank</span>
</div>
<p class="text-slate-500 font-medium">Top 5% of all users</p>
<h3 class="font-display-lg text-slate-900">Elite Tier</h3>
</div>
<div class="pt-6">
<div class="flex justify-between text-label-sm mb-2">
<span class="text-slate-500">Next Rank: Master</span>
<span class="text-primary font-bold">850/1000 XP</span>
</div>
<div class="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
<div class="h-full bg-primary w-[85%] rounded-full"></div>
</div>
</div>
</div>
</div>
</section>
<!-- Quests Grid -->
<div class="grid grid-cols-12 gap-8">
<!-- Daily Quests -->
<div class="col-span-12 lg:col-span-7">
<div class="flex justify-between items-end mb-6">
<div>
<h3 class="font-display-lg text-slate-900">Daily Quests</h3>
<p class="text-slate-500 font-body-md">Refreshes in 8 hours</p>
</div>
<button class="text-primary font-lexend font-bold text-body-md hover:underline">View All</button>
</div>
<div class="space-y-4">
<!-- Quest Card 1 -->
<div class="bg-white p-6 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-all cursor-pointer">
<div class="flex gap-6 items-center">
<div class="relative w-16 h-16 flex-shrink-0">
<svg class="w-full h-full transform -rotate-90">
<circle class="text-slate-50" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-width="4"></circle>
<circle class="text-primary" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-dasharray="175.9" stroke-dashoffset="44" stroke-width="4"></circle>
</svg>
<span class="material-symbols-outlined absolute inset-0 flex items-center justify-center text-primary">directions_run</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<h4 class="font-lexend font-bold text-slate-900 text-body-lg">Morning Momentum</h4>
<span class="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black rounded uppercase">+250 XP</span>
</div>
<p class="text-slate-500 text-body-md mt-1">Complete a 20-minute cardio session before 10:00 AM.</p>
<div class="flex items-center gap-4 mt-3">
<div class="flex -space-x-2">
<div class="w-6 h-6 rounded-full bg-slate-200 border-2 border-white overflow-hidden">
<img class="w-full h-full object-cover" data-alt="portrait of a man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBtwCe9yi4mLw7WNeVF_e2VfBNXz_efQMCZ26uBPFj64pJ9ZQgu-pHDNjLyyKxtLyf7rtXFjo6b6iZpXxk2RPj9FWfC2487zGx3FvBp-rLPxwMjR5zcbohlJsNWnF92-F2GGgnFLtkdvWFQauj_iX-UkpF7PwWxO9T7S3nbXDXMgiOtyVmM-d8fhiENm2PvQqYKgR-15steADfWUw9g40CA4uYhwnquRA7m_8NFOzMbusUkk032yLhJLCqb3wJjmQCJhYPcF85ylKb4"/>
</div>
<div class="w-6 h-6 rounded-full bg-slate-300 border-2 border-white overflow-hidden">
<img class="w-full h-full object-cover" data-alt="portrait of a woman" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCdJTVTViUrl1JxY0aNdXuUGYl-TmIlzuI-FX4LbBVVW8hCTbgmoC_4l8vRO5_CsWRoj1a9xrvgxuF0XapHWEPLY60Dr5n5Ahq7vYpK4iVoFnXdNDhDrex93yGODfFJFOpQeNdBZYxUQi-iUCkljrsVNxjA-Ut2YCn93uoPZw9TIqultoD6ZnXtCWLJ5UYDpJm8DgENhFICke5BaF3BD7sPATMgB0HreV86PUzJM7aWRlUYqv1yZGbLkMAgzdJSadICTgOfNRvfuO4J"/>
</div>
<div class="w-6 h-6 rounded-full bg-slate-100 border-2 border-white flex items-center justify-center text-[8px] font-bold text-slate-500">+12k</div>
</div>
<span class="text-[11px] text-slate-400 font-medium">12.4k athletes participating</span>
</div>
</div>
</div>
</div>
<!-- Quest Card 2 -->
<div class="bg-white p-6 rounded-2xl border border-slate-100 group hover:border-primary/30 transition-all cursor-pointer">
<div class="flex gap-6 items-center">
<div class="relative w-16 h-16 flex-shrink-0">
<svg class="w-full h-full transform -rotate-90">
<circle class="text-slate-50" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-width="4"></circle>
<circle class="text-slate-200" cx="32" cy="32" fill="transparent" r="28" stroke="currentColor" stroke-dasharray="175.9" stroke-dashoffset="175.9" stroke-width="4"></circle>
</svg>
<span class="material-symbols-outlined absolute inset-0 flex items-center justify-center text-slate-300">water_drop</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<h4 class="font-lexend font-bold text-slate-900 text-body-lg">Hydration Hero</h4>
<span class="px-2 py-1 bg-primary/10 text-primary text-[10px] font-black rounded uppercase">+100 XP</span>
</div>
<p class="text-slate-500 text-body-md mt-1">Log 3 liters of water intake throughout the day.</p>
<p class="text-label-sm text-slate-400 mt-2 font-bold uppercase tracking-wider">Progress: 0.8 / 3.0 L</p>
</div>
</div>
</div>
<!-- Quest Card 3 (Completed) -->
<div class="bg-slate-50 p-6 rounded-2xl border border-transparent opacity-75">
<div class="flex gap-6 items-center">
<div class="w-16 h-16 rounded-full bg-tertiary flex items-center justify-center text-white">
<span class="material-symbols-outlined">check_circle</span>
</div>
<div class="flex-1">
<div class="flex justify-between items-start">
<h4 class="font-lexend font-bold text-slate-900 text-body-lg line-through">Deep Rest</h4>
<span class="px-2 py-1 bg-tertiary/10 text-tertiary text-[10px] font-black rounded uppercase">Completed</span>
</div>
<p class="text-slate-500 text-body-md mt-1">Achieved 7+ hours of high-quality sleep.</p>
</div>
</div>
</div>
</div>
</div>
<!-- Weekly Challenges -->
<div class="col-span-12 lg:col-span-5">
<div class="flex justify-between items-end mb-6">
<div>
<h3 class="font-display-lg text-slate-900">Weekly Challenges</h3>
<p class="text-slate-500 font-body-md">Week 24 Progress</p>
</div>
</div>
<div class="bg-white rounded-[2rem] border border-slate-100 overflow-hidden">
<div class="p-8 space-y-8">
<!-- Challenge 1 -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
<span class="material-symbols-outlined">timer</span>
</div>
<div>
<p class="font-lexend font-bold text-slate-900">HIIT Master</p>
<p class="text-label-sm text-slate-500">4 / 5 sessions done</p>
</div>
</div>
<div class="text-right">
<p class="text-primary font-black font-lexend">80%</p>
</div>
</div>
<div class="h-2 w-full bg-slate-100 rounded-full">
<div class="h-full bg-primary w-[80%] rounded-full shadow-[0_0_12px_rgba(0,62,199,0.3)]"></div>
</div>
</div>
<!-- Challenge 2 -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-orange-100 flex items-center justify-center text-orange-600">
<span class="material-symbols-outlined">local_fire_department</span>
</div>
<div>
<p class="font-lexend font-bold text-slate-900">Calorie Burner</p>
<p class="text-label-sm text-slate-500">2,450 / 5,000 kcal</p>
</div>
</div>
<div class="text-right">
<p class="text-orange-600 font-black font-lexend">49%</p>
</div>
</div>
<div class="h-2 w-full bg-slate-100 rounded-full">
<div class="h-full bg-orange-500 w-[49%] rounded-full"></div>
</div>
</div>
<!-- Challenge 3 -->
<div class="space-y-4">
<div class="flex justify-between items-center">
<div class="flex items-center gap-3">
<div class="w-10 h-10 rounded-xl bg-emerald-100 flex items-center justify-center text-emerald-600">
<span class="material-symbols-outlined">stairs</span>
</div>
<div>
<p class="font-lexend font-bold text-slate-900">Incline Warrior</p>
<p class="text-label-sm text-slate-500">120 / 500 floors</p>
</div>
</div>
<div class="text-right">
<p class="text-emerald-600 font-black font-lexend">24%</p>
</div>
</div>
<div class="h-2 w-full bg-slate-100 rounded-full">
<div class="h-full bg-emerald-500 w-[24%] rounded-full"></div>
</div>
</div>
</div>
<div class="bg-slate-50 p-6 border-t border-slate-100">
<div class="flex items-center justify-between mb-4">
<h5 class="text-label-sm font-black uppercase tracking-widest text-slate-400">Reward Pool</h5>
<span class="material-symbols-outlined text-slate-400">info</span>
</div>
<div class="flex gap-4">
<div class="flex-1 bg-white p-3 rounded-xl border border-slate-200 text-center">
<p class="text-primary font-bold">1,200</p>
<p class="text-[10px] text-slate-400 uppercase">Tokens</p>
</div>
<div class="flex-1 bg-white p-3 rounded-xl border border-slate-200 text-center">
<p class="text-primary font-bold">5%</p>
<p class="text-[10px] text-slate-400 uppercase">Store Disc.</p>
</div>
<div class="flex-1 bg-white p-3 rounded-xl border border-slate-200 text-center">
<p class="text-primary font-bold">Rare</p>
<p class="text-[10px] text-slate-400 uppercase">Loot Box</p>
</div>
</div>
</div>
</div>
</div>
</div>
<!-- Community Leaderboard Quick View -->
<section class="mt-12">
<div class="bg-white p-8 rounded-[2rem] border border-slate-100">
<div class="flex justify-between items-center mb-8">
<div>
<h3 class="font-display-lg text-slate-900">Sprint Leaderboard</h3>
<p class="text-slate-500">Live rankings for the Solstice Sprint</p>
</div>
<div class="flex gap-2">
<button class="px-4 py-2 bg-slate-50 text-slate-600 font-bold rounded-lg text-body-md">Global</button>
<button class="px-4 py-2 bg-primary text-white font-bold rounded-lg text-body-md">Friends</button>
</div>
</div>
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
<!-- Top 3 -->
<div class="flex items-center gap-4 p-4 rounded-2xl bg-blue-50/30 border border-primary/10">
<span class="text-2xl font-black italic text-primary/30 w-8">01</span>
<div class="w-12 h-12 rounded-full overflow-hidden border-2 border-primary">
<img class="w-full h-full object-cover" data-alt="headshot of a sporty man" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDZPFU9A62-MjyMJJcrbYmxlADmZkM55CuT7eUhE4Qmr9ClidE_SAPymUz9-pdnzRGVyEtCdb52DdNbT8hjhrRQNNJCg-IElxNfu5mccAz5Gmq2NJ7QjLCY73ZmIiGwVTNpinDcFHtP5PuyS8idQOvBA_q_hPuLgE0E8tCVqz3XOQRKQdOQLt_GgP-UwuJZi1FBTh8G55CwvLxh34UnpF9FuubnYbjLVawQKpHst3-UWQhGKTx8lyhozAejiwELK2z3IQZWV6oE3gi4"/>
</div>
<div class="flex-1">
<p class="font-lexend font-bold text-slate-900">Marcus Chen</p>
<p class="text-label-sm text-slate-500">48.2 / 50 km</p>
</div>
<span class="material-symbols-outlined text-yellow-500" style="font-variation-settings: 'FILL' 1;">workspace_premium</span>
</div>
<div class="flex items-center gap-4 p-4 rounded-2xl bg-slate-50 border border-slate-100">
<span class="text-2xl font-black italic text-slate-300 w-8">02</span>
<div class="w-12 h-12 rounded-full overflow-hidden border-2 border-slate-200">
<img class="w-full h-full object-cover" data-alt="headshot of a sporty woman" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDklv29bhheKVRXjY41lPNfWDNA7BAWX3uZPAr7AkdNmHNtEu2UAoOpP5ZG3Hs--BHUi1e4QQdpSZ6oDrRrrdZS-jFrW-r4MSlmCNdN8LT6ywkREfSizmd7V-V4fhKwFfiCgaDzVqUAvFliqe32j9Jbel63v0CptZHIF9aizJN38nuz-dFqLQQpVhD4p7Vote9CxQX9KVjmUqs7n_cxfr7WQBJuJB2SWmuw8A4ThF87UQStFH81zXUNXCs86Rn2uOnpH0KJYyLuqNu-"/>
</div>
<div class="flex-1">
<p class="font-lexend font-bold text-slate-900">Sarah Jenkins</p>
<p class="text-label-sm text-slate-500">44.5 / 50 km</p>
</div>
</div>
<div class="flex items-center gap-4 p-4 rounded-2xl bg-primary ring-4 ring-primary/20 scale-105 shadow-xl">
<span class="text-2xl font-black italic text-white/40 w-8">03</span>
<div class="w-12 h-12 rounded-full overflow-hidden border-2 border-white/40">
<img class="w-full h-full object-cover" data-alt="user profile photo" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCe9ctlqawl_arixkp63pHBps5BshHZyP8TspRyEvpOtKlyogwkib_qzcULBio3qiU_HuVFhNq5VdtFGLXRS7uJ7_Rq67ruG135AFoB6JhQtlxWUKk-GOJZs-Vs0iBjRHT_iwKuBeERdGQpFzgBGolH9vsKCCrhIqobV0XmKtOE9oNCZggn_BIl3yW2NUxL06mQWbxck85QFQZdh3WYr9iAIVBAjyD7D7E2PitoRi7kNRxM2-Pc2e6SzXHVVVr2o-n5YWkz2uQND7B7"/>
</div>
<div class="flex-1">
<p class="font-lexend font-bold text-white">Alex Rivers (You)</p>
<p class="text-label-sm text-white/80">42.1 / 50 km</p>
</div>
</div>
</div>
</div>
</section>
</div>
</main>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
