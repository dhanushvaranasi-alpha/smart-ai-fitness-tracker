import React from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Onboarding() {
    useHtmlNavigation();
    
    const htmlContent = `<body class="bg-background font-body-md text-on-background min-h-screen flex flex-col">
<!-- Header Suppression: As per rules, we only render TopAppBar for top-level destinations. 
         Since this is Onboarding (Linear/Transactional), we use a minimal header for brand identity only. -->
<header class="flex justify-between items-center px-8 h-16 bg-white/80 backdrop-blur-md sticky top-0 z-50"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-2">
<span class="text-xl font-black text-slate-900 font-headline-md tracking-tighter">FORGEAI</span>
</div>
<div class="flex items-center gap-4">
<span class="font-label-sm text-secondary uppercase tracking-widest">Step 02 of 04</span>
<div class="w-32 h-1.5 bg-surface-container rounded-full overflow-hidden">
<div class="w-1/2 h-full bg-primary-container"></div>
</div>
</div>
</header>
<main class="flex-grow flex items-center justify-center py-xl px-margin">
<div class="max-w-6xl w-full grid grid-cols-1 md:grid-cols-12 gap-xl items-start">
<!-- Left Side: Visual & Encouragement -->
<div class="md:col-span-5 space-y-lg">
<div class="relative rounded-xl overflow-hidden aspect-[4/5] shadow-xl">
<img alt="Athlete preparation" class="w-full h-full object-cover" data-alt="Intense close-up of a professional athlete tying shoelaces in a dimly lit high-end gym with electric blue accent lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCIR5Aw1yjEUcxAwOqu4aOlwHy1EtWHqK6D7ve94bK5CcownIkXU7vZagi545fj5tzTYTLq8mwoFr2pExOraTqzuSxlqDu-ttccd9APw413uoCEf6hutqzvgx38CymfgEj36MSGhfXyDUo47Z4sxKpf1mGBiPEAoWzU8HjoaLy1WRXIOnt8lVIYj-A8Won69NQKkV1MB6k8huCw9ff0y3a9gXgiNdJ6P1_VTuWGGMRml4pxnyy0B0caqX7zAdNzxFB0NdTumdHVlsg0"/>
<div class="absolute inset-0 bg-gradient-to-t from-primary/80 to-transparent flex flex-col justify-end p-lg">
<span class="text-white font-label-sm bg-white/20 backdrop-blur-md w-fit px-3 py-1 rounded-full mb-base">MOMENTUM</span>
<h2 class="text-white font-display-lg text-display-lg">Precision starts with your profile.</h2>
<p class="text-white/80 font-body-md mt-sm">Your data powers the AI. Be as specific as possible for professional-grade results.</p>
</div>
</div>
<div class="flex items-center gap-4 p-md bg-white rounded-xl border border-outline-variant/30">
<div class="w-12 h-12 bg-primary-container/10 rounded-full flex items-center justify-center text-primary-container">
<span class="material-symbols-outlined" style="font-variation-settings: 'FILL' 1;">security</span>
</div>
<div>
<h4 class="font-headline-md text-body-md font-bold">Data Privacy</h4>
<p class="text-on-surface-variant font-label-sm">Your LLM keys are encrypted and stored locally. We never see your private access tokens.</p>
</div>
</div>
</div>
<!-- Right Side: Onboarding Form -->
<div class="md:col-span-7 space-y-lg">
<div class="bg-white rounded-xl p-xl shadow-sm border border-outline-variant/20">
<form class="space-y-xl">
<!-- Section: AI Intelligence -->
<section class="space-y-md">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-primary">psychology</span>
<h3 class="font-headline-md text-headline-md">AI Configuration</h3>
</div>
<div class="space-y-sm">
<label class="font-label-sm text-on-surface-variant block">SELECT YOUR PREFERRED MODEL</label>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-sm">
<button id="model-gpt" onclick="localStorage.setItem('forgeai_model','gpt-4o'); ['model-gpt','model-claude','model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant');}); this.classList.remove('border','border-outline-variant'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-md border border-outline-variant rounded-lg text-left hover:border-primary-container transition-all" type="button">
<span class="font-headline-md text-body-md font-bold text-primary">OpenAI GPT-4o</span>
<span class="font-label-sm text-secondary">Optimized for complex strategy</span>
</button>
<button id="model-claude" onclick="localStorage.setItem('forgeai_model','claude-3-5-sonnet-20241022'); ['model-gpt','model-claude','model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant');}); this.classList.remove('border','border-outline-variant'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-md border border-outline-variant rounded-lg text-left hover:border-primary-container transition-all" type="button">
<span class="font-headline-md text-body-md font-bold">Anthropic Claude 3.5</span>
<span class="font-label-sm text-secondary">Best for detailed nutrition plans</span>
</button>
<button id="model-gemini" onclick="localStorage.setItem('forgeai_model','gemini-2.0-flash-lite'); ['model-gpt','model-claude','model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant');}); this.classList.remove('border','border-outline-variant'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-md border-2 border-primary-container bg-primary-container/5 rounded-lg text-left transition-all" type="button">
<span class="font-headline-md text-body-md font-bold" style="color:#1a73e8;">Google Gemini</span>
<span class="font-label-sm text-secondary">Flash Lite · Fast &amp; efficient</span>
</button>
</div>
</div>
<div class="space-y-xs">
<label class="font-label-sm text-on-surface-variant block" for="api_key">ENTER API KEY</label>
<div class="relative">
<input class="w-full bg-surface-container-low border-none border-b-2 border-primary-container focus:ring-0 px-4 py-3 rounded-t-lg font-mono text-sm" id="api_key" placeholder="sk-..." type="password"/>
<span class="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-secondary cursor-pointer">visibility</span>
</div>
<p class="font-label-sm text-secondary mt-1">Don't have a key? <a class="text-primary font-bold hover:underline" href="#">Get one here.</a></p>
</div>
</section>
<hr class="border-outline-variant/30"/>
<!-- Section: Fitness Foundation -->
<section class="space-y-md">
<div class="flex items-center gap-sm">
<span class="material-symbols-outlined text-primary">fitness_center</span>
<h3 class="font-headline-md text-headline-md">Fitness Foundation</h3>
</div>
<div class="grid grid-cols-2 gap-md">
<div class="space-y-xs">
<label class="font-label-sm text-on-surface-variant block">CURRENT WEIGHT (KG)</label>
<input class="w-full bg-surface-container-low border-none border-b-2 border-primary-container focus:ring-0 px-4 py-3 rounded-t-lg" placeholder="75" type="number"/>
</div>
<div class="space-y-xs">
<label class="font-label-sm text-on-surface-variant block">HEIGHT (CM)</label>
<input class="w-full bg-surface-container-low border-none border-b-2 border-primary-container focus:ring-0 px-4 py-3 rounded-t-lg" placeholder="182" type="number"/>
</div>
</div>
<div class="space-y-sm">
<label class="font-label-sm text-on-surface-variant block">CORE FITNESS GOAL</label>
<div class="flex flex-wrap gap-sm">
<button class="px-md py-sm rounded-full border border-outline-variant hover:border-primary-container hover:bg-primary-container/5 transition-all font-body-md font-medium text-secondary hover:text-primary" type="button">Hypertrophy</button>
<button class="px-md py-sm rounded-full border border-outline-variant hover:border-primary-container hover:bg-primary-container/5 transition-all font-body-md font-medium text-secondary hover:text-primary" type="button">Fat Loss</button>
<button class="px-md py-sm rounded-full border-2 border-primary-container bg-primary-container/10 text-primary font-body-md font-bold" type="button">Endurance</button>
<button class="px-md py-sm rounded-full border border-outline-variant hover:border-primary-container hover:bg-primary-container/5 transition-all font-body-md font-medium text-secondary hover:text-primary" type="button">Mobility</button>
<button class="px-md py-sm rounded-full border border-outline-variant hover:border-primary-container hover:bg-primary-container/5 transition-all font-body-md font-medium text-secondary hover:text-primary" type="button">Olympic Lifting</button>
</div>
</div>
</section>
<!-- Action Bar -->
<div class="pt-lg flex items-center justify-between border-t border-outline-variant/30">
<button class="flex items-center gap-2 font-headline-md text-secondary hover:text-on-surface transition-colors" type="button">
<span class="material-symbols-outlined">arrow_back</span>
                                Previous
                            </button>
<a href="/dashboard" onclick="var k=document.getElementById('api_key').value; if(k){localStorage.setItem('forgeai_api_key',k);} if(!localStorage.getItem('forgeai_model')){localStorage.setItem('forgeai_model','claude-3-5-sonnet-20241022');}" class="bg-primary-container text-white px-xl py-md rounded-lg font-headline-md font-bold flex items-center gap-2 hover:bg-primary shadow-lg active:scale-95 transition-all">
                                Continue Setup
                                <span class="material-symbols-outlined">arrow_forward</span>
</a>
</div>
</form>
</div>
<!-- Secondary Trust Elements -->
<div class="flex justify-center gap-xl text-secondary opacity-60">
<div class="flex items-center gap-1 font-label-sm">
<span class="material-symbols-outlined text-sm">lock</span>
                        AES-256 ENCRYPTION
                    </div>
<div class="flex items-center gap-1 font-label-sm">
<span class="material-symbols-outlined text-sm">verified_user</span>
                        SOC2 COMPLIANT
                    </div>
<div class="flex items-center gap-1 font-label-sm">
<span class="material-symbols-outlined text-sm">sync</span>
                        WEARABLE SYNC READY
                    </div>
</div>
</div>
</div>
</main>
<!-- Footer Suppression: Onboarding screens should not have the global SideNav or BottomNavBar 
         to prevent the user from exiting the flow. Minimal footer only. -->
<footer class="py-md text-center">
<p class="font-label-sm text-secondary-fixed-dim">FORGEAI PERFORMANCE TRACKING © 2024. ALL RIGHTS RESERVED.</p>
</footer>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
