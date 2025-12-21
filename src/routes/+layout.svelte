<script lang="ts">
  import "../app.css";
  import favicon from "$lib/assets/favicon.svg";
  import { facilitator, crypto, weather } from "$lib/data";
  import * as Avatar from "$lib/components/ui/avatar";
  let { children } = $props();
</script>

<svelte:head>
  <link rel="icon" href={favicon} />
  <!-- Import Google Fonts for a more premium look -->
  <link rel="preconnect" href="https://fonts.googleapis.com" />
  <link
    rel="preconnect"
    href="https://fonts.gstatic.com"
    crossorigin="anonymous"
  />
  <link
    href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&display=swap"
    rel="stylesheet"
  />
</svelte:head>

<div
  class="flex h-screen bg-[#F0EFED] font-['Inter',sans-serif] text-slate-700 overflow-hidden"
>
  <!-- Left Sidebar -->
  <aside
    class="w-64 bg-slate-100 flex flex-col shadow-inner border-r border-white/50 z-10"
  >
    <div class="p-6">
      <div class="flex items-center gap-3 mb-1">
        <div
          class="w-8 h-8 rounded bg-slate-800 flex items-center justify-center text-white"
        >
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"
            ><path
              d="M4 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2V6zM14 6a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2V6zM4 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2H6a2 2 0 01-2-2v-2zM14 16a2 2 0 012-2h2a2 2 0 012 2v2a2 2 0 01-2 2h-2a2 2 0 01-2-2v-2z"
            ></path></svg
          >
        </div>
        <h1 class="text-xl font-bold text-slate-800 tracking-tight">
          OneSight
        </h1>
      </div>
      <p
        class="text-[0.65rem] uppercase tracking-wider text-slate-500 font-semibold ml-11"
      >
        Custody & Trading Java Team
      </p>
    </div>

    <nav class="flex-1 py-4 px-4 space-y-6 overflow-y-auto">
      {#each [{ name: "Planning", icon: "M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01" }, { name: "Business Intro", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" }, { name: "Tech Refinement", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }, { name: "Business Refinement", icon: "M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" }, { name: "Kaizen CheckPoint", icon: "M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z", active: true }, { name: "Business Intro", icon: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" }, { name: "Tech Refinement", icon: "M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" }, { name: "Sprint Review", icon: "M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" }, { name: "Retrospective", icon: "M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" }] as item}
        <div class="relative group">
          <a
            href="/"
            class={`flex items-center px-4 py-3 rounded-xl transition-all duration-200 ${item.active ? "bg-gradient-to-r from-slate-800 to-slate-900 text-white shadow-lg shadow-slate-900/30 font-medium scale-[1.02]" : "text-slate-500 hover:bg-white/60 hover:text-slate-900"}`}
          >
            <div
              class={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${item.active ? "bg-white/10 text-white" : "bg-slate-200/50 text-slate-500 group-hover:bg-slate-200 group-hover:text-slate-800"}`}
            >
              <svg
                class="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                ><path
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  stroke-width="2"
                  d={item.icon}
                ></path></svg
              >
            </div>
            <span class="text-xs tracking-wide">{item.name}</span>
          </a>
          {#if item.active}
            <div
              class="absolute left-0 top-1/2 -translate-x-[3px] -translate-y-1/2 w-[3px] h-8 bg-slate-900 rounded-r-full"
            ></div>
          {/if}
        </div>
      {/each}

      <div class="pt-8 px-4 text-center">
        <h3 class="text-sm font-bold text-slate-800 tracking-tight">Pictet</h3>
        <p class="text-[0.6rem] text-slate-400">Technologies</p>
      </div>
    </nav>
  </aside>

  <!-- Main Content -->
  <main class="flex-1 flex flex-col min-w-0 bg-[#E8E8E8]">
    <!-- Top Header Widgets -->
    <header class="h-28 px-8 py-4 flex gap-6 z-10">
      <!-- Facilitator Widget -->
      <div
        class="flex-1 bg-white rounded-2xl p-4 flex items-center gap-6 shadow-sm border border-slate-100 relative overflow-hidden group"
      >
        <div
          class="absolute top-0 right-0 p-3 opacity-10 group-hover:opacity-20 transition-opacity"
        >
          <svg class="w-16 h-16" fill="currentColor" viewBox="0 0 24 24"
            ><path
              d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
            ></path></svg
          >
        </div>
        <!-- Facilitator Avatar -->
        <Avatar.Root
          class="w-14 h-14 border-2 border-white shadow-md relative z-10"
        >
          <Avatar.Fallback
            class="bg-slate-200 text-slate-500 font-bold text-lg"
          >
            {facilitator.name.substring(0, 2).toUpperCase()}
          </Avatar.Fallback>
        </Avatar.Root>
        <div class="relative z-10">
          <p
            class="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1"
          >
            {facilitator.role}
          </p>
          <h3 class="text-xl font-bold text-slate-800">{facilitator.name}</h3>
          <p class="text-xs text-slate-500 mt-0.5 font-medium">
            {facilitator.period}
          </p>
        </div>
      </div>

      <!-- Crypto Widget -->
      <div
        class="flex-1 bg-white rounded-2xl p-4 flex items-center justify-center gap-5 shadow-sm border border-slate-100 relative overflow-hidden group"
      >
        <div
          class="w-14 h-14 rounded-full bg-gradient-to-br from-orange-400 to-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/20"
        >
          <svg class="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"
            ><path
              d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1.41 16.09V20h-2.67v-1.93H8.5v-2.68h-1.1v-2.68h1.1v-2.63h-1.1v-2.68h3.33V5h2.67v1.93h2.25v2.68h-2.25v2.63h2.25v2.68h-2.25v1.93h2.55v2.68H13.41zM11 15h2v-2h-2v2zm0-4.5h2v-2h-2v2z"
            ></path></svg
          >
        </div>
        <div>
          <h3
            class="text-xl font-bold text-slate-800 flex items-baseline gap-2"
          >
            {crypto.price}
            <span class="text-sm font-normal text-slate-500">BTC</span>
          </h3>
          <p class="text-xs font-medium text-green-600 mt-1 flex items-center">
            <svg
              class="w-3 h-3 mr-1"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              ><path
                stroke-linecap="round"
                stroke-linejoin="round"
                stroke-width="2"
                d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
              ></path></svg
            >
            {crypto.change}
          </p>
        </div>
      </div>

      <!-- Weather/Status Widget -->
      <div
        class="flex-1 bg-gradient-to-br from-slate-800 to-slate-900 text-white rounded-2xl p-4 flex items-center justify-between px-8 shadow-lg shadow-slate-900/20 relative overflow-hidden"
      >
        <div
          class="absolute inset-0 bg-white/5 opacity-0 hover:opacity-10 transition-opacity"
        ></div>
        <div class="text-center relative z-10">
          <span class="text-3xl mb-2 block">⛅</span>
          <p class="text-sm font-medium text-slate-300">{weather.tempRange}</p>
        </div>
        <div class="text-right relative z-10">
          <p
            class="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1"
          >
            {weather.date}
          </p>
          <div class="flex items-center gap-2 justify-end">
            <span class="relative flex h-2 w-2">
              <span
                class="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"
              ></span>
              <span
                class="relative inline-flex rounded-full h-2 w-2 bg-green-500"
              ></span>
            </span>
            <span class="text-xs text-slate-300 font-medium"
              >Software up to date</span
            >
          </div>
        </div>
      </div>
    </header>

    <!-- Scrollable Content -->
    <div class="flex-1 overflow-auto p-8 pt-0">
      {@render children()}
    </div>
  </main>
</div>
