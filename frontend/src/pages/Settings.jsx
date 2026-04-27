import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import useHtmlNavigation from '../hooks/useHtmlNavigation';

export default function Settings() {
    useHtmlNavigation();

    useEffect(() => {
        const existingKey = localStorage.getItem('forgeai_api_key');
        if (existingKey) {
            const input = document.getElementById('forgeai-api-key-settings');
            if (input) input.value = existingKey;
            const badge = document.getElementById('forgeai-key-badge');
            if (badge) badge.classList.remove('hidden');
            const hint = document.getElementById('forgeai-key-hint');
            if (hint) hint.textContent = 'Key loaded from storage. You can replace it and save again.';
        }
        const existingPrompt = localStorage.getItem('forgeai_system_prompt');
        if (existingPrompt) {
            const textarea = document.getElementById('forgeai-system-prompt');
            if (textarea) textarea.value = existingPrompt;
        }
        // Highlight the active model button
        const savedModel = localStorage.getItem('forgeai_model') || '';
        const modelMap = {
            'settings-model-gpt':    savedModel.startsWith('gpt'),
            'settings-model-claude': savedModel.startsWith('claude'),
            'settings-model-gemini': savedModel.startsWith('gemini'),
        };
        Object.entries(modelMap).forEach(([id, isActive]) => {
            const el = document.getElementById(id);
            if (!el) return;
            if (isActive) {
                el.classList.add('border-2', 'border-primary-container', 'bg-primary-container/5');
                el.classList.remove('border', 'border-outline-variant/60');
            } else {
                el.classList.remove('border-2', 'border-primary-container', 'bg-primary-container/5');
                el.classList.add('border', 'border-outline-variant/60');
            }
        });
        // Pre-fill override if model doesn't match any preset
        const isPreset = ['gpt-4o', 'claude-3-5-sonnet-20241022', 'gemini-2.0-flash-lite'].includes(savedModel);
        if (savedModel && !isPreset) {
            const override = document.getElementById('forgeai-model-id-override');
            if (override) override.value = savedModel;
        }

        // Test Connection handler
        const testBtn = document.getElementById('forgeai-test-btn');
        if (testBtn) {
            testBtn.addEventListener('click', () => {
                const btn = document.getElementById('forgeai-test-btn');
                const result = document.getElementById('forgeai-test-result');
                const key = localStorage.getItem('forgeai_api_key');
                const model = localStorage.getItem('forgeai_model') || 'claude-3-5-sonnet-20241022';
                const provider = model.startsWith('gpt') ? 'OpenAI' : model.startsWith('gemini') ? 'Google Gemini' : 'Anthropic';

                if (!key) {
                    result.textContent = 'No API key saved — paste your key and click Save Changes first.';
                    result.className = 'mt-3 text-sm font-lexend px-3 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200';
                    return;
                }

                btn.textContent = 'Testing…';
                btn.disabled = true;
                result.textContent = 'Sending a real request to ' + provider + '…';
                result.className = 'mt-3 text-sm font-lexend px-3 py-2 rounded-lg bg-blue-50 text-blue-700 border border-blue-200';

                fetch('http://localhost:8000/api/chat', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({
                        message: 'Respond with exactly: CONNECTION OK',
                        api_key: key,
                        model: model,
                        history: [],
                        system: 'You are a connectivity test. Reply only with: CONNECTION OK',
                    }),
                })
                .then(r => r.ok ? r.json() : r.json().then(e => { throw new Error(e.detail || 'HTTP ' + r.status); }))
                .then(data => {
                    btn.textContent = 'Test Connection';
                    btn.disabled = false;
                    const reply = data.response ? data.response.slice(0, 120) : '(empty)';
                    result.innerHTML =
                        '<strong>Connected!</strong> ' + provider + ' responded via model ' +
                        '<code style="font-family:monospace;background:#dcfce7;padding:1px 4px;border-radius:3px">' + model + '</code>.' +
                        '<br><span style="font-size:11px;opacity:0.7">LLM reply: ' + reply.replace(/</g, '&lt;') + '</span>';
                    result.className = 'mt-3 text-sm font-lexend px-3 py-2 rounded-lg bg-green-50 text-green-800 border border-green-200';
                })
                .catch(err => {
                    btn.textContent = 'Test Connection';
                    btn.disabled = false;
                    result.innerHTML =
                        '<strong>Connection failed.</strong> ' + provider + ' returned:<br>' +
                        '<code style="font-family:monospace;font-size:11px">' + err.message.replace(/</g, '&lt;') + '</code>';
                    result.className = 'mt-3 text-sm font-lexend px-3 py-2 rounded-lg bg-red-50 text-red-700 border border-red-200';
                });
            });
        }
    }, []);
    
    const htmlContent = `<body class="text-on-background min-h-screen">
<!-- TopAppBar -->
<header class="bg-white dark:bg-gray-950 border-b border-gray-100 dark:border-gray-900 shadow-sm dark:shadow-none fixed top-0 left-0 right-0 z-50 h-16 flex justify-between items-center w-full px-4 md:px-margin font-lexend antialiased"><button class="lg:hidden p-2 mr-2 text-slate-500 hover:text-blue-600 transition-colors z-50 flex-shrink-0" onclick="document.dispatchEvent(new CustomEvent('open-mobile-sidebar'))"><span class="material-symbols-outlined text-2xl">menu</span></button>
<div class="flex items-center gap-4">
<div class="w-10 h-10 rounded-full overflow-hidden bg-surface-container border-2 border-primary-container hidden sm:block">
<img class="w-full h-full object-cover" data-alt="close up of a determined athlete with sweat on brow in a dramatic gym setting with blue lighting" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBvFbvFWoCPnM2aewXSL97MLiWJ83SfgIc_gB_xdXTaMcuvyxDjUH1Eqt1NosolbBbzFm52viQEMfgSrFyew-pGGncZ6Gy-uD_BGwZ9lf0OJaCIPTWrx6pNPFhzWPR0SK_ZlSiCVoEQUduLz3teTeAa1NTP-U4Q0D2GK8XlVwO_ScIjdDNEj5DvJT7rjZOswU7Pkh-dJ8dMXXFQ5RXkgNfv3MgV6hak168mheEACjJgVvS_ke9535lDyqT_iUe0Dh4yeTqlHubLN6ge"/>
</div>
<h1 class="font-lexend font-bold tracking-tight text-xl md:text-2xl italic text-blue-600 dark:text-blue-500 uppercase">FORGEAI</h1>
</div>
<!-- Desktop Nav -->
<nav class="hidden md:flex items-center gap-8 text-on-surface-variant font-label-sm uppercase tracking-wider">
<a class="hover:text-primary transition-colors" href="/dashboard">Dashboard</a>
<a class="hover:text-primary transition-colors" href="/aicoach">AI Coach</a>
<a class="hover:text-primary transition-colors" href="/progress">Progress</a>
<a class="text-primary border-b-2 border-primary pb-1" href="/settings">Settings</a>
</nav>
<div class="flex items-center gap-2 md:gap-4">
<button class="p-2 rounded-full hover:bg-gray-50 transition-colors active:scale-95 transition-transform duration-200">
<span class="material-symbols-outlined text-gray-500" data-icon="notifications">notifications</span>
</button>
<div class="w-10 h-10 rounded-full overflow-hidden border border-gray-200 sm:hidden">
<img class="w-full h-full object-cover" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgu7uZj3hdZPTJl9B5b8WNQnCy9rMQsZ32Fks2MYbJhR_gbF618MvULy2T7tyq_U0q2Tb0dlwAfR-8Lthr23XManWr5ZFmiIUn4fBCgNOrjcQroV9Ru1N0F5hrMXsBn454nRaMlacuUo8p8o2gqpNQuuqN-vDmI-sNa08TfQi3BADhLmYmNInW_uDgCnixl6775W0NbTnd-Kbk3MZBAVGXPjiMZVhueXYID_2CEiTrsRe25wwFH4PlhWf0UtDP7uJ9XxZfrxeGfi0V"/>
</div>
</div>
</header>
<main class="pt-24 pb-32 md:pb-16 px-4 md:px-margin max-w-7xl mx-auto min-h-screen">
<div class="mb-10 lg:mb-12">
<h2 class="font-display-lg text-2xl md:text-display-lg text-on-surface mb-2">Settings</h2>
<p class="font-body-md text-sm md:text-body-md text-secondary">Manage your high-performance profile and AI neural engine.</p>
</div>
<div class="bento-grid">
<!-- Profile Section -->
<section class="col-span-12 lg:col-span-8 bg-white rounded-xl border border-surface-container-high p-4 md:p-md shadow-sm">
<div class="flex items-center justify-between mb-6">
<h3 class="font-headline-md text-lg md:text-headline-md flex items-center gap-3">
<span class="material-symbols-outlined text-primary" data-icon="person">person</span>
                        Profile
                    </h3>
<button class="text-primary font-label-sm uppercase tracking-wider hover:underline">Edit Info</button>
</div>
<div class="flex flex-col md:flex-row gap-6 md:gap-8 items-center md:items-start">
<div class="relative group cursor-pointer">
<div class="w-24 h-24 md:w-32 md:h-32 rounded-2xl overflow-hidden shadow-md">
<img class="w-full h-full object-cover" data-alt="professional portrait of an athlete in training gear looking confident against a dark blue background" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDgu7uZj3hdZPTJl9B5b8WNQnCy9rMQsZ32Fks2MYbJhR_gbF618MvULy2T7tyq_U0q2Tb0dlwAfR-8Lthr23XManWr5ZFmiIUn4fBCgNOrjcQroV9Ru1N0F5hrMXsBn454nRaMlacuUo8p8o2gqpNQuuqN-vDmI-sNa08TfQi3BADhLmYmNInW_uDgCnixl6775W0NbTnd-Kbk3MZBAVGXPjiMZVhueXYID_2CEiTrsRe25wwFH4PlhWf0UtDP7uJ9XxZfrxeGfi0V"/>
</div>
<div class="absolute -bottom-2 -right-2 bg-primary text-white p-1.5 rounded-lg border-2 border-white shadow-sm group-hover:scale-110 transition-transform">
<span class="material-symbols-outlined text-[18px]" data-icon="edit">edit</span>
</div>
</div>
<div class="flex-1 space-y-4 md:space-y-6 w-full">
<div class="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
<div>
<label class="font-label-sm text-secondary uppercase block mb-1">Full Name</label>
<div class="font-body-md text-on-surface py-2 border-b-2 border-surface-container">Marcus Thorne</div>
</div>
<div>
<label class="font-label-sm text-secondary uppercase block mb-1">Email</label>
<div class="font-body-md text-on-surface py-2 border-b-2 border-surface-container">m.thorne@forge.ai</div>
</div>
</div>
</div>
</div>
</section>
<!-- Status Indicator Card -->
<section class="col-span-12 lg:col-span-4 bg-primary text-white rounded-xl p-6 md:p-md flex flex-col justify-between shadow-lg h-full">
<div>
<div class="flex justify-between items-start">
<div class="font-label-sm uppercase tracking-widest opacity-80">Subscription</div>
<div class="flex items-center gap-1 bg-white/20 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase">
<span class="w-2 h-2 rounded-full bg-tertiary animate-pulse"></span>
                            Active
                        </div>
</div>
<div class="mt-8">
<div class="font-headline-md text-2xl md:text-headline-md mb-1">Elite Plan</div>
<div class="font-body-md opacity-90 text-sm">Next renewal: Oct 12, 2024</div>
</div>
</div>
<button class="mt-8 w-full py-4 bg-white text-primary font-lexend font-bold rounded-lg active:scale-95 hover:bg-gray-100 transition-all">Manage Billing</button>
</section>
<!-- AI Configuration Section -->
<section class="col-span-12 bg-white rounded-xl border-2 border-primary-container p-6 md:p-md shadow-md relative overflow-hidden">
<div class="absolute top-0 right-0 p-4 opacity-5 hidden sm:block">
<span class="material-symbols-outlined text-[160px]" data-icon="psychology">psychology</span>
</div>
<div class="relative z-10">
<h3 class="font-headline-md text-xl md:text-headline-md flex items-center gap-3 mb-2 text-primary">
<span class="material-symbols-outlined" data-icon="bolt">bolt</span>
                        AI Configuration
                    </h3>
<p class="font-body-md text-secondary mb-8 max-w-2xl text-sm md:text-base">Power your ForgeAi Coach with your own LLM model. This allows for personalized workout generation and advanced biometric analysis.</p>
<div class="max-w-3xl grid grid-cols-1 xl:grid-cols-2 gap-8 items-start">
<div class="space-y-6">
<!-- Model Selector -->
<div>
<label class="font-label-sm text-on-surface-variant uppercase block mb-2">Select Model</label>
<div class="grid grid-cols-1 sm:grid-cols-3 gap-3 mb-3">
<button id="settings-model-gpt" onclick="localStorage.setItem('forgeai_model','gpt-4o'); ['settings-model-gpt','settings-model-claude','settings-model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant/60');}); this.classList.remove('border','border-outline-variant/60'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-3 border border-outline-variant/60 rounded-lg text-left hover:border-primary-container transition-all" type="button">
<span class="text-sm font-bold text-primary">OpenAI GPT-4o</span>
<span class="text-xs text-secondary">gpt-4o</span>
</button>
<button id="settings-model-claude" onclick="localStorage.setItem('forgeai_model','claude-3-5-sonnet-20241022'); ['settings-model-gpt','settings-model-claude','settings-model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant/60');}); this.classList.remove('border','border-outline-variant/60'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-3 border border-outline-variant/60 rounded-lg text-left hover:border-primary-container transition-all" type="button">
<span class="text-sm font-bold">Anthropic Claude</span>
<span class="text-xs text-secondary">claude-3-5-sonnet</span>
</button>
<button id="settings-model-gemini" onclick="localStorage.setItem('forgeai_model','gemini-2.0-flash-lite'); ['settings-model-gpt','settings-model-claude','settings-model-gemini'].forEach(id=>{var el=document.getElementById(id); el.classList.remove('border-2','border-primary-container','bg-primary-container/5'); el.classList.add('border','border-outline-variant/60');}); this.classList.remove('border','border-outline-variant/60'); this.classList.add('border-2','border-primary-container','bg-primary-container/5');" class="flex flex-col items-start p-3 border border-outline-variant/60 rounded-lg text-left hover:border-primary-container transition-all" type="button">
<span class="text-sm font-bold" style="color:#1a73e8;">Google Gemini</span>
<span class="text-xs text-secondary">Flash Lite</span>
</button>
</div>
<div>
<label class="font-label-sm text-on-surface-variant uppercase block mb-1">Custom Model ID <span class="normal-case text-secondary font-normal">(override)</span></label>
<input id="forgeai-model-id-override" class="w-full bg-surface-container-low border border-outline-variant/40 focus:border-primary rounded-lg px-3 py-2 text-sm font-mono focus:outline-none transition-all" placeholder="e.g. gemini-3.1-flash-lite-preview" type="text"/>
<p class="text-xs text-secondary mt-1">Leave blank to use the selected model above. Use this for preview or custom model IDs.</p>
<button onclick="var v=document.getElementById('forgeai-model-id-override').value.trim(); if(v){localStorage.setItem('forgeai_model',v); this.textContent='Saved!'; setTimeout(()=>{this.textContent='Apply Override';},1500);}" class="mt-2 px-3 py-1.5 bg-surface-container border border-outline-variant/40 text-sm font-lexend font-bold rounded-lg hover:border-primary hover:text-primary transition-all active:scale-95">Apply Override</button>
</div>
</div>
<!-- API Key -->
<div>
<label class="font-label-sm text-on-surface-variant uppercase block mb-2 flex items-center gap-2">
                                    LLM API Key
                                    <span class="material-symbols-outlined text-[14px] text-secondary cursor-help" title="Your key is stored locally and never sent to our servers">info</span>
                                    <span id="forgeai-key-badge" class="hidden text-[10px] font-bold text-tertiary bg-tertiary/10 px-2 py-0.5 rounded uppercase tracking-wider">Key saved</span>
</label>
<div class="relative">
<input id="forgeai-api-key-settings" class="w-full bg-surface-container-low border-b-2 border-primary-container px-4 py-4 rounded-t-lg font-mono focus:outline-none focus:ring-0 text-primary-container transition-all pr-12" placeholder="Paste your API key here…" type="password"/>
<button type="button" onclick="var inp=document.getElementById('forgeai-api-key-settings'); var icon=this.querySelector('span'); if(inp.type==='password'){inp.type='text'; icon.textContent='visibility_off';}else{inp.type='password'; icon.textContent='visibility';}" class="absolute right-4 top-1/2 -translate-y-1/2 text-secondary hover:text-primary transition-colors">
<span class="material-symbols-outlined">visibility</span>
</button>
</div>
<p id="forgeai-key-hint" class="text-xs text-secondary mt-1">Paste your key above and click Save Changes.</p>
</div>
<div class="flex flex-col sm:flex-row gap-4">
<button onclick="var k=document.getElementById('forgeai-api-key-settings').value.trim(); if(k){localStorage.setItem('forgeai_api_key',k); var badge=document.getElementById('forgeai-key-badge'); if(badge) badge.classList.remove('hidden'); var hint=document.getElementById('forgeai-key-hint'); if(hint) hint.textContent='Key loaded from storage. You can replace it and save again.'; this.textContent='Saved!'; setTimeout(()=>{ this.innerHTML='<span class=\\'material-symbols-outlined text-[20px]\\'>save</span> Save Changes'; },1500);} else { this.textContent='Enter a key first'; setTimeout(()=>{ this.innerHTML='<span class=\\'material-symbols-outlined text-[20px]\\'>save</span> Save Changes'; },1500); }" class="flex-1 min-h-[48px] bg-primary text-white font-lexend font-bold rounded-lg hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2">
<span class="material-symbols-outlined text-[20px]" data-icon="save">save</span>
                                    Save Changes
                                </button>
<button id="forgeai-test-btn" class="px-6 min-h-[48px] border-2 border-outline text-on-surface font-lexend font-bold rounded-lg hover:bg-gray-50 active:scale-[0.98] transition-all">
                                    Test Connection
                                </button>
</div>
<div id="forgeai-test-result" class="hidden"></div>
</div>
<div class="bg-blue-50/50 p-6 rounded-xl border border-blue-100 self-stretch flex flex-col justify-center">
<div class="flex items-start gap-4">
<div class="bg-blue-600/10 p-2 rounded-lg">
<span class="material-symbols-outlined text-blue-600" data-icon="lock">lock</span>
</div>
<div>
<h4 class="font-bold text-blue-900 mb-1">Privacy First Architecture</h4>
<p class="text-sm text-blue-700 leading-relaxed font-body-md">Your API key is stored locally in your device's secure enclave. ForgeAi servers never see or process your raw credentials. Communication with providers is encrypted end-to-end.</p>
</div>
</div>
</div>
</div>
<!-- System Prompt Section -->
<div class="mt-8 pt-8 border-t border-gray-100">
<label class="font-label-sm text-on-surface-variant uppercase block mb-2 flex items-center gap-2">
  <span class="material-symbols-outlined text-[14px]">psychology</span>
  Coach System Prompt
</label>
<p class="text-xs text-secondary mb-3">Personalise how your AI Coach behaves. Describe your fitness level, goals, or any context you want it to always know. The safety guardrail is always active and cannot be removed.</p>
<textarea id="forgeai-system-prompt" rows="6" class="w-full bg-surface-container-low border border-outline-variant/40 focus:border-primary rounded-xl px-4 py-3 text-sm font-body-md resize-y focus:outline-none focus:ring-0 transition-all" placeholder="e.g. I am a 28-year-old intermediate lifter focused on hypertrophy. I train 4 days per week and have a slight lower-back sensitivity. Always tailor advice to progressive overload principles."></textarea>
<div class="flex items-center justify-between mt-3">
  <p class="text-xs text-secondary flex items-center gap-1">
    <span class="material-symbols-outlined text-[14px] text-tertiary" style="font-variation-settings: 'FILL' 1;">verified_user</span>
    Safety guardrail is always enforced on top of this prompt.
  </p>
  <button onclick="var p=document.getElementById('forgeai-system-prompt').value; localStorage.setItem('forgeai_system_prompt', p); this.textContent='Saved!'; setTimeout(()=>{ this.textContent='Save Prompt'; },1500);" class="px-4 py-2 bg-primary text-white font-lexend font-bold text-sm rounded-lg active:scale-95 transition-all">Save Prompt</button>
</div>
</div>
</div>
</div>
</section>
<!-- Notifications Card -->
<section class="col-span-12 md:col-span-6 bg-white rounded-xl border border-surface-container-high p-6 md:p-md shadow-sm">
<h3 class="font-headline-md text-lg md:text-headline-md flex items-center gap-3 mb-8">
<span class="material-symbols-outlined text-primary" data-icon="notifications">notifications</span>
                    Notifications
                </h3>
<div class="space-y-8">
<div class="flex justify-between items-center group">
<div class="flex-1 pr-4">
<div class="font-body-lg font-semibold text-on-surface group-hover:text-primary transition-colors">Workout Reminders</div>
<div class="text-xs md:text-sm text-secondary">Nudges based on your ideal training window.</div>
</div>
<div class="w-12 h-6 bg-primary rounded-full relative cursor-pointer flex-shrink-0">
<div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
</div>
</div>
<div class="flex justify-between items-center group">
<div class="flex-1 pr-4">
<div class="font-body-lg font-semibold text-on-surface group-hover:text-primary transition-colors">AI Insights</div>
<div class="text-xs md:text-sm text-secondary">Weekly performance reports and trends.</div>
</div>
<div class="w-12 h-6 bg-primary rounded-full relative cursor-pointer flex-shrink-0">
<div class="absolute right-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
</div>
</div>
<div class="flex justify-between items-center group">
<div class="flex-1 pr-4">
<div class="font-body-lg font-semibold text-on-surface group-hover:text-primary transition-colors">Social Updates</div>
<div class="text-xs md:text-sm text-secondary">Activity from your Forge circles.</div>
</div>
<div class="w-12 h-6 bg-surface-container-highest rounded-full relative cursor-pointer flex-shrink-0">
<div class="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow-sm"></div>
</div>
</div>
</div>
</section>
<!-- Account & Security Card -->
<section class="col-span-12 md:col-span-6 bg-white rounded-xl border border-surface-container-high p-6 md:p-md shadow-sm">
<h3 class="font-headline-md text-lg md:text-headline-md flex items-center gap-3 mb-8">
<span class="material-symbols-outlined text-primary" data-icon="security">security</span>
                    Account &amp; Security
                </h3>
<ul class="space-y-2">
<li class="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-secondary group-hover:text-primary transition-colors" data-icon="key">key</span>
<span class="font-body-md font-medium">Change Password</span>
</div>
<span class="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</li>
<li class="flex items-center justify-between p-4 rounded-xl hover:bg-surface-container-low transition-colors cursor-pointer group">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined text-secondary group-hover:text-primary transition-colors" data-icon="phonelink_lock">phonelink_lock</span>
<span class="font-body-md font-medium">Two-Factor Auth</span>
</div>
<div class="flex items-center gap-2">
<span class="text-[10px] font-bold text-tertiary bg-tertiary-container/20 px-2 py-0.5 rounded uppercase tracking-wider">Enabled</span>
<span class="material-symbols-outlined text-secondary group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</div>
</li>
<li class="flex items-center justify-between p-4 rounded-xl hover:bg-red-50 transition-colors cursor-pointer group text-error">
<div class="flex items-center gap-4">
<span class="material-symbols-outlined" data-icon="delete">delete</span>
<span class="font-body-md font-medium">Delete Account</span>
</div>
<span class="material-symbols-outlined group-hover:translate-x-1 transition-transform" data-icon="chevron_right">chevron_right</span>
</li>
</ul>
</section>
</div>
</main>
<!-- BottomNavBar (Mobile Only) -->
<nav class="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 h-20 pb-safe bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-900 shadow-[0_-4px_12px_rgba(0,0,0,0.05)] rounded-t-2xl hidden !hidden">
<button class="flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 px-3 py-1 hover:text-blue-500 active:scale-90 transition-all duration-200 ease-out">
<span class="material-symbols-outlined" data-icon="dashboard">dashboard</span>
<span class="font-lexend text-[10px] font-bold uppercase tracking-wider mt-1">Dashboard</span>
</button>
<button class="flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 px-3 py-1 hover:text-blue-500 active:scale-90 transition-all duration-200 ease-out">
<span class="material-symbols-outlined" data-icon="psychology">psychology</span>
<span class="font-lexend text-[10px] font-bold uppercase tracking-wider mt-1">AI Coach</span>
</button>
<button class="flex flex-col items-center justify-center text-gray-400 dark:text-gray-600 px-3 py-1 hover:text-blue-500 active:scale-90 transition-all duration-200 ease-out">
<span class="material-symbols-outlined" data-icon="monitoring">monitoring</span>
<span class="font-lexend text-[10px] font-bold uppercase tracking-wider mt-1">Progress</span>
</button>
<button class="flex flex-col items-center justify-center bg-blue-50 dark:bg-blue-900/20 text-blue-600 dark:text-blue-400 rounded-xl px-3 py-1 active:scale-90 transition-all duration-200 ease-out">
<span class="material-symbols-outlined" data-icon="settings" style="font-variation-settings: 'FILL' 1;">settings</span>
<span class="font-lexend text-[10px] font-bold uppercase tracking-wider mt-1">Settings</span>
</button>
</nav>
</body>`;
    return (
        <div dangerouslySetInnerHTML={{ __html: htmlContent }} />
    );
}
