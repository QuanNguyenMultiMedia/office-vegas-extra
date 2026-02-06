<template>
  <div class="min-h-screen bg-slate-50 text-slate-900 font-sans selection:bg-indigo-100 selection:text-indigo-900">
    <!-- Navbar -->
    <nav class="fixed top-0 w-full bg-white/80 backdrop-blur-md border-b border-slate-100 z-50">
      <div class="container mx-auto px-6 h-16 flex items-center justify-between">
        <!-- Logo -->
        <div class="flex items-center gap-2">
          <span class="text-2xl">🎰</span>
          <span class="font-bold text-xl tracking-tight text-slate-900">Office Vegas</span>
        </div>

        <!-- Right Side -->
        <div class="flex items-center gap-4">
          <router-link 
            to="/login" 
            class="hidden md:inline-flex items-center justify-center px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors"
          >
            Sign in
          </router-link>
          <router-link 
            to="/register" 
            class="inline-flex items-center justify-center px-5 py-2 text-sm font-semibold text-white transition-all bg-indigo-600 rounded-full hover:bg-indigo-700 hover:shadow-lg hover:shadow-indigo-500/30 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
          >
            Get Started
          </router-link>
        </div>
      </div>
    </nav>

    <!-- Hero Section -->
    <main class="pt-32 pb-16 md:pt-48 md:pb-32 px-6">
      <div class="container mx-auto max-w-5xl text-center">
        <div class="inline-block px-4 py-1.5 mb-8 rounded-full bg-indigo-50 border border-indigo-100">
          <span class="text-sm font-medium text-indigo-600">Beta Access Now Open ✨</span>
        </div>
        
        <h1 class="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-slate-900 leading-tight">
          Make work feel less like work 
          <span class="text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">and more like a win.</span>
        </h1>
        
        <p class="text-xl md:text-2xl text-slate-500 mb-12 max-w-2xl mx-auto leading-relaxed">
          Gamify your daily tasks, earn coin rewards, and climb the leaderboard. The comprehensive engagement platform for modern teams.
        </p>

        <div class="flex flex-col md:flex-row items-center justify-center gap-4">
          <router-link 
            to="/register" 
            class="w-full md:w-auto px-8 py-4 text-lg font-semibold text-white bg-slate-900 rounded-xl hover:bg-slate-800 transition-all hover:scale-105"
          >
            Start for free
          </router-link>
          <router-link 
            to="/login" 
            class="w-full md:w-auto px-8 py-4 text-lg font-semibold text-slate-600 bg-white border border-slate-200 rounded-xl hover:bg-slate-50 transition-all hover:border-slate-300"
          >
            Live Demo
          </router-link>
        </div>
      </div>
    </main>

    <!-- Features Preview -->
    <section class="py-24 bg-white border-t border-slate-100">
      <div class="container mx-auto px-6">
        <div class="grid grid-cols-1 md:grid-cols-3 gap-12">
          <!-- Feature 1 -->
          <div class="p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <div class="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6">
              <span class="text-2xl">🏆</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Leaderboards</h3>
            <p class="text-slate-500 leading-relaxed">
              Spark healthy competition with real-time rankings. Visualize performance and celebrate top achievers instantly.
            </p>
          </div>

          <!-- Feature 2 -->
          <div class="p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <div class="w-12 h-12 bg-purple-100 rounded-xl flex items-center justify-center mb-6">
              <span class="text-2xl">💎</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Rewards Store</h3>
            <p class="text-slate-500 leading-relaxed">
              Redeem hard-earned coins for real-world perks. From gift cards to extra PTO, make every contribution count.
            </p>
          </div>

          <!-- Feature 3 -->
          <div class="p-8 rounded-2xl bg-slate-50 border border-slate-100">
            <div class="w-12 h-12 bg-pink-100 rounded-xl flex items-center justify-center mb-6">
              <span class="text-2xl">⚡️</span>
            </div>
            <h3 class="text-xl font-bold text-slate-900 mb-3">Instant Feedback</h3>
            <p class="text-slate-500 leading-relaxed">
              Managers can issue spot bonuses and feedback in seconds. Keep morale high with timely recognition.
            </p>
          </div>
        </div>
      </div>
    </section>

    <!-- Simple Footer -->
    <footer class="py-12 bg-slate-50 text-center border-t border-slate-200">
      <p class="text-slate-400">© 2026 Office Vegas. Built for teams that win.</p>
    </footer>
  </div>
</template>

<script setup lang="ts">
// Minimal setup
</script>
