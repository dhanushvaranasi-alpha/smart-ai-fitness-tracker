import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Leaderboard() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background text-on-background font-body-md">
<!-- Sidebar Navigation Shell -->
<aside class="hidden lg:flex lg:flex-col h-screen w-64 fixed left-0 top-0 border-r border-slate-100 bg-white py-6 font-lexend tracking-tight shadow-none z-50">
<div class="px-6 mb-10">
<h1 class="text-2xl font-black italic tracking-tighter text-blue-600">FORGEAI</h1>
<p class="text-[10px] font-bold tracking-widest text-slate-400 mt-1 uppercase">PERFORMANCE TRACKING</p>
</div>
<nav class="flex-1 px-4 space-y-1">
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/dashboard">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span>Dashboard</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/workout">
<span class="material-symbols-outlined" data-icon="fitness_center">fitness_center</span>
<span>Workouts</span>
</a>
<!-- Active State: Analytics / Leaderboard -->
<a class="flex items-center gap-3 px-4 py-3 text-blue-600 font-bold bg-blue-50/50 border-r-4 border-blue-600 transition-all active:scale-98 duration-200" href="/progress">
<span class="material-symbols-outlined active-tab" data-icon="leaderboard" style="font-variation-settings: 'FILL' 1;">leaderboard</span>
<span>Analytics</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/workout-detail">
<span class="material-symbols-outlined" data-icon="restaurant">restaurant</span>
<span>Nutrition</span>
</a>
<a class="flex items-center gap-3 px-4 py-3 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98 duration-200" href="/quests">
<span class="material-symbols-outlined" data-icon="groups">groups</span>
<span>Community</span>
</a>
</nav>
<div class="px-4 mb-6">
<a href="/workout-detail" class="w-full py-4 bg-primary text-white font-bold rounded-xl shadow-lg shadow-blue-200/50 hover:bg-blue-700 transition-all active:scale-95 flex items-center justify-center">
                Start Workout
            </a>
</div>
<footer class="px-4 pt-6 border-t border-slate-100 space-y-1">
<a class="flex items-center gap-3 px-4 py-2 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98" href="/settings">
<span class="material-symbols-outlined text-xl" data-icon="settings">settings</span>
<span class="text-sm">Settings</span>
</a>
<a class="flex items-center gap-3 px-4 py-2 text-slate-500 font-medium hover:bg-slate-50 hover:text-blue-600 transition-all active:scale-98" href="/chat">
<span class="material-symbols-outlined text-xl" data-icon="help">help</span>
<span class="text-sm">Support</span>
</a>
</footer>
</aside>
<!-- Top App Bar Shell -->
<header class="fixed top-0 right-0 w-full lg:w-[calc(100%-16rem)] h-16 z-40 border-b border-slate-100 bg-white/80 backdrop-blur-md flex justify-between items-center px-4 lg:px-8 font-lexend transition-all duration-300 ease-in-out"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-6">
<div class="relative">
<span class="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-slate-400">search</span>
<input class="pl-10 pr-4 py-2 bg-slate-100 border-none rounded-full w-64 text-sm focus:ring-2 focus:ring-blue-600/20" placeholder="Search athletes or challenges..." type="text"/>
</div>
</div>
<div class="flex items-center gap-4">
<button class="p-2 text-slate-500 hover:bg-slate-50 rounded-lg transition-all">
<span class="material-symbols-outlined" data-icon="notifications_active">notifications_active</span>
</button>
<div class="flex items-center gap-3 pl-4 border-l border-slate-100">
<div class="text-right">
<p class="text-xs font-bold text-slate-900 leading-none">Alex Forge</p>
<p class="text-[10px] text-blue-600 font-medium uppercase tracking-wider">Elite Member</p>
</div>
<img alt="User fitness avatar" class="w-9 h-9 rounded-full object-cover border-2 border-blue-600/20" data-alt="Close-up portrait of a determined athlete with short hair in high-contrast studio lighting, focused gaze" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAIBYJnM-RYePFaoN-1rPt3KKrIuHgequZwbraByxM1c893rGgA4FoT2Sp-y0WQfRQqxYNwIde2isQiFAlToVocinahzKZhsFLB07WWl6apOLU8kPWq0yKNwDyQNIx5JkRhxQKtuiLDTlF-JS1wUlzBEP3rdca-Kazq95xjRckOMicffir0fHcCA_Jwa5nt1Ne1rywzGF2LjlumaaDPB-bYLoO5vMIbT93CFDrdoWr4uJZyewkFaf0m-EJLVw0RcfqoOHKjS8_176mF"/>
</div>
</div>
</header>
<!-- Main Content Canvas -->
<main class="ml-0 lg:ml-64 pt-16 min-h-screen pb-20 lg:pb-0">
<div class="p-8 max-w-7xl mx-auto">
<!-- Hero Stats / Leaderboard Header -->
<div class="mb-10 flex flex-col md:flex-row md:items-end justify-between gap-6">
<div>
<h2 class="font-display-lg text-display-lg text-slate-900 mb-2">Community Leaderboard</h2>
<p class="font-body-md text-slate-500 max-w-lg">Comparing performance across the San Francisco region. Update resets in 4 days, 12 hours.</p>
</div>
<div class="flex gap-2">
<span class="px-4 py-2 bg-white border border-slate-200 rounded-lg text-sm font-bold text-slate-700 flex items-center gap-2">
<span class="material-symbols-outlined text-blue-600" style="font-variation-settings: 'FILL' 1;">location_on</span>
                        San Francisco, CA
                    </span>
<button class="px-4 py-2 bg-blue-600 text-white rounded-lg text-sm font-bold shadow-md shadow-blue-200 flex items-center gap-2">
<span class="material-symbols-outlined text-sm" data-icon="share">share</span>
                        Share Progress
                    </button>
</div>
</div>
<!-- Bento Grid Section -->
<div class="grid grid-cols-12 gap-6 mb-8">
<!-- Rank Spotlight Card -->
<div class="col-span-12 lg:col-span-4 bg-primary-container p-8 rounded-xl relative overflow-hidden flex flex-col justify-between min-h-[320px]">
<div class="relative z-10">
<span class="inline-block px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-[10px] font-black uppercase text-white tracking-widest mb-4">Your Position</span>
<div class="flex items-baseline gap-2">
<span class="font-display-xl text-white text-7xl">#12</span>
<span class="text-white/60 font-lexend font-bold">Top 5%</span>
</div>
<p class="text-white/80 font-body-md mt-4 max-w-[200px]">You're only 450 XP away from breaking into the Top 10.</p>
</div>
<div class="relative z-10 mt-8 flex gap-4">
<div class="bg-white/10 backdrop-blur-md p-4 rounded-xl flex-1">
<p class="text-[10px] font-bold text-white/60 uppercase">Weekly XP</p>
<p class="text-xl font-bold text-white">4,280</p>
</div>
<div class="bg-white/10 backdrop-blur-md p-4 rounded-xl flex-1">
<p class="text-[10px] font-bold text-white/60 uppercase">Streak</p>
<p class="text-xl font-bold text-white">18 Days</p>
</div>
</div>
<!-- Abstract Background Shape -->
<div class="absolute -bottom-10 -right-10 w-48 h-48 bg-white/10 rounded-full blur-3xl"></div>
</div>
<!-- Leaderboard Table Card -->
<div class="col-span-12 lg:col-span-8 bg-white border border-slate-100 rounded-xl shadow-sm flex flex-col">
<div class="p-6 border-b border-slate-50 flex items-center justify-between">
<h3 class="font-headline-md text-slate-900">Top Performers</h3>
<div class="flex gap-4">
<button class="text-blue-600 font-bold text-sm border-b-2 border-blue-600 pb-1">Weekly</button>
<button class="text-slate-400 font-medium text-sm hover:text-slate-600 transition-colors pb-1">All-time</button>
</div>
</div>
<div class="overflow-x-auto">
<table class="w-full text-left">
<thead class="bg-slate-50/50">
<tr class="text-[10px] font-black uppercase text-slate-400 tracking-widest">
<th class="px-6 py-4">Rank</th>
<th class="px-6 py-4">Athlete</th>
<th class="px-6 py-4">Experience</th>
<th class="px-6 py-4">Active Streak</th>
<th class="px-6 py-4 text-right">Trend</th>
</tr>
</thead>
<tbody class="divide-y divide-slate-50">
<!-- Rank 1 -->
<tr class="hover:bg-slate-50/50 transition-colors">
<td class="px-6 py-5">
<div class="w-8 h-8 rounded-full bg-yellow-100 text-yellow-700 flex items-center justify-center font-black text-sm">1</div>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<img alt="User avatar" class="w-8 h-8 rounded-full object-cover" data-alt="Strong male athlete lifting dumbbells in a moody, high-contrast gym setting with dramatic shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBKXsWurrjvbeW2o69DhYB9HSzHvqiV36DuNApeijWTjtder3LunyFi9xWv5S-mW_9fUJU94Qz7ku6loImJpvi0wLTu3NYVvWdSMtdMsL4GbW1RYD_0ZWId_CXeUUTXKq6LXwVf6l7JNWjRrUEJuoYmoqHCa_icEcxQvKqcxMNXgum1ZbJNA07EhQYXo-xCb1zWiCO4napzdlAi8WLQsu0echphMsnKLldEA6kM7jg7nH3Yo8pPGbL2nU9Vg9JZxwuHdOeFDbdseiUW"/>
<div>
<p class="font-bold text-slate-900 text-sm">Marcus Vane</p>
<p class="text-[10px] text-slate-400">Powerlifting</p>
</div>
</div>
</td>
<td class="px-6 py-5 font-bold text-slate-700 text-sm">12,450 XP</td>
<td class="px-6 py-5">
<div class="flex items-center gap-1 text-orange-600">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
<span class="text-sm font-bold">42</span>
</div>
</td>
<td class="px-6 py-5 text-right">
<span class="material-symbols-outlined text-green-500" data-icon="trending_up">trending_up</span>
</td>
</tr>
<!-- Rank 2 -->
<tr class="hover:bg-slate-50/50 transition-colors">
<td class="px-6 py-5">
<div class="w-8 h-8 rounded-full bg-slate-100 text-slate-600 flex items-center justify-center font-black text-sm">2</div>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<img alt="User avatar" class="w-8 h-8 rounded-full object-cover" data-alt="Athletic woman in yoga gear during sunrise, peaceful setting, golden hour natural light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuASAfdIteHofF59ttmC0futbWLTnlEkvHNv9hU9bpOnWpubYk5Y_yn512iwiQMN8xTtWB1wtbCHcSaMBe_uAdoc06ryvrvCEyPCJcHSfWThFfPvXXxJHQVSRUQ2qnYGJe7aKWoRaQQpK1qVxlkOgakA3WMwHbYHw59JNnySB-qCaJFSk_ikefVjZEXz4MLuHQBlPmaXaI5wUZ9NvbAv_PtKh-vTkzay3KXYtWTvvnRUZnecnfdrMDWjylm9yBKr2KSkmEyUwH4ktqwV"/>
<div>
<p class="font-bold text-slate-900 text-sm">Elena Ross</p>
<p class="text-[10px] text-slate-400">Endurance</p>
</div>
</div>
</td>
<td class="px-6 py-5 font-bold text-slate-700 text-sm">11,820 XP</td>
<td class="px-6 py-5">
<div class="flex items-center gap-1 text-orange-600">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
<span class="text-sm font-bold">31</span>
</div>
</td>
<td class="px-6 py-5 text-right">
<span class="material-symbols-outlined text-slate-300" data-icon="remove">remove</span>
</td>
</tr>
<!-- Rank 3 -->
<tr class="hover:bg-slate-50/50 transition-colors">
<td class="px-6 py-5">
<div class="w-8 h-8 rounded-full bg-orange-50 text-orange-800 flex items-center justify-center font-black text-sm">3</div>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<img alt="User avatar" class="w-8 h-8 rounded-full object-cover" data-alt="Portrait of a runner dripping with sweat after a workout, urban background, bright midday sun" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBp-089_y-M7qpgvl5_c_kkl5Y2av8PpqBUQ8U-t76Y8dlUwobgJcqCDQRKjPxJUXjaJ0Hu8JYjSC-XCc2VXf2ibDtuHQgc-anIjR8YzEzY7_bTJzxDVN21DStfwJ6mi-x7_H8pGKBuCxEPV8ZX1_7l8QO0mt-giZ07FD1_dGdYy6ZP15Lv3K8M3VcOvb6NR60iuDONgNbdnLjvY7I0i_coYFmVe1saR3LuOMtf_gzz7TF1RLUuNIlz3bndlNO3AIky_cRNStDilLiZ"/>
<div>
<p class="font-bold text-slate-900 text-sm">Jordan Lee</p>
<p class="text-[10px] text-slate-400">HIIT</p>
</div>
</div>
</td>
<td class="px-6 py-5 font-bold text-slate-700 text-sm">10,900 XP</td>
<td class="px-6 py-5">
<div class="flex items-center gap-1 text-orange-600">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
<span class="text-sm font-bold">12</span>
</div>
</td>
<td class="px-6 py-5 text-right">
<span class="material-symbols-outlined text-green-500" data-icon="trending_up">trending_up</span>
</td>
</tr>
<!-- Your Rank (Truncated view logic) -->
<tr class="bg-blue-50/30">
<td class="px-6 py-5">
<div class="w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-black text-sm">12</div>
</td>
<td class="px-6 py-5">
<div class="flex items-center gap-3">
<img alt="Your avatar" class="w-8 h-8 rounded-full object-cover border border-blue-600" data-alt="Determined athlete face in high-contrast light" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBc_Zk5uEI6jABDARz4lg4l3c00_gOAPcfARDkz4n58oL6TPDAivYHHsU9d2yPse6bTh8RblYWwzi9cMpmOq9_yOxYEMq955LwoDxLG4dVO7ekbZawyOPPekya_pSckoDqz2h-OsnpateaBP5ze-2dI3NL6MJnbre6DOE_HBSexGAPtXeZcyJb8RtQg0BIk4zr1rGEIQ4xRVn6Az3XCLGXGoiFJUKiSVCU6sUKo3cFEO_hpxld8dAKpJTFK0TFmU0cP7pRBzUoHitlv"/>
<div>
<p class="font-bold text-blue-700 text-sm">Alex Forge (You)</p>
<p class="text-[10px] text-blue-500">Cross-Training</p>
</div>
</div>
</td>
<td class="px-6 py-5 font-bold text-blue-700 text-sm">4,280 XP</td>
<td class="px-6 py-5">
<div class="flex items-center gap-1 text-orange-600">
<span class="material-symbols-outlined text-sm" style="font-variation-settings: 'FILL' 1;">local_fire_department</span>
<span class="text-sm font-bold">18</span>
</div>
</td>
<td class="px-6 py-5 text-right">
<span class="material-symbols-outlined text-blue-500" data-icon="trending_up">trending_up</span>
</td>
</tr>
</tbody>
</table>
</div>
<div class="p-4 border-t border-slate-50 flex justify-center">
<button class="text-sm font-bold text-slate-500 hover:text-blue-600 transition-colors flex items-center gap-2">
                            View Full Regional Rankings
                            <span class="material-symbols-outlined text-sm" data-icon="expand_more">expand_more</span>
</button>
</div>
</div>
<!-- Secondary Metric Cards (Right Side or Bottom) -->
<div class="col-span-12 md:col-span-6 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
<div class="flex justify-between items-start mb-6">
<div>
<p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Local Challenge</p>
<h4 class="text-lg font-bold text-slate-900 leading-tight">SF 10k Dash Challenge</h4>
</div>
<div class="bg-blue-50 p-2 rounded-lg">
<span class="material-symbols-outlined text-blue-600" data-icon="distance">distance</span>
</div>
</div>
<div class="flex items-end justify-between">
<div>
<p class="text-2xl font-black text-slate-900">4 / 10 <span class="text-sm font-normal text-slate-400">runs</span></p>
<div class="w-48 h-2 bg-slate-100 rounded-full mt-2 overflow-hidden">
<div class="bg-blue-600 h-full w-[40%] rounded-full"></div>
</div>
</div>
<span class="px-3 py-1 bg-tertiary/10 text-tertiary text-[10px] font-bold rounded-full">Ends Sat</span>
</div>
</div>
<div class="col-span-12 md:col-span-6 bg-white p-6 rounded-xl border border-slate-100 shadow-sm">
<div class="flex justify-between items-start mb-6">
<div>
<p class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">Active Streaks</p>
<h4 class="text-lg font-bold text-slate-900 leading-tight">Consistency King</h4>
</div>
<div class="bg-orange-50 p-2 rounded-lg">
<span class="material-symbols-outlined text-orange-600" data-icon="workspace_premium">workspace_premium</span>
</div>
</div>
<div class="flex items-center gap-4">
<div class="flex -space-x-2">
<img alt="User" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Athlete profile thumbnail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXIFA8B8VV2fo3sXf-Ocw4_dyfPvcfzXk1ML_qhZO2vB4ZCCxJJlrG18LswKbzTvEIhUm-7aphsTrUNG-RNcSxlqiV6PikPdMASNmbWkGcX2fUJ5B3Fme3bVH-52QrPEGhZy7S9gvoqWX6LIOF9XN8JmRWMIsbCuD_hB-K_2RIpLwEPWVYekd50Pn-wblB_cerc5Iqn-znFsOhuMK1YPmfV4EURQ42UAjLJfn0axy15soZiRkYFaTvIc1dX7cnHF9kCF2QBf1g--Fj"/>
<img alt="User" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Athlete profile thumbnail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDSsVTxTFnW8GY42DIVVgE0W3lLWyHXNy8iR0hQYw8CwRFcJFmSo5QevBigQoGhw2PQ5qUGEstcHyYeggltNax3ivv_vVtEMI8adUDRgrs6Sz7s6xMIiNXAVnm1IpmrsGWffJUVdAzJXBJOc29XFhpJ1GdPiyS8BVbgjH9QhXYykNQ7xKBAM3iQAf_egV_BIAbdQdvt32qHYexIBLFNd4voN0AHNUeZgH_OTOUYs7jPtNiA1KKUldFqhmGD0ItP1el4IbNNMG9QumsL"/>
<img alt="User" class="w-8 h-8 rounded-full border-2 border-white object-cover" data-alt="Athlete profile thumbnail" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCjZUKFr0kYtTZRbHnvvr2spBsEW3opbC9CD3XD2YDIBdRz2EhvTUlNxQmmDZp5Ay5Vd_GsH2XJjPmKHDkL1bfu4haBskEYn8xSMaMDVwCiWNG6P012-OmhtSb3ctU3tC2PPDQyg8LvFJG4raGDGaZGRUpbm5EJExXlgb3IU2vLsEaIMhXrkjSJP0ST9Yku91hMRSZutQZh1IcW9Kb0gfrxp5rU9xEQrwFjN_soSkinHG1HtlMq38Q6mi-DSCHjk7TRnCKcVgdqEzII"/>
<div class="w-8 h-8 rounded-full border-2 border-white bg-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-500">+12</div>
</div>
<p class="text-sm text-slate-500">Join 15 others in the 2-week daily streak club.</p>
</div>
</div>
</div>
</div>
</main>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
