<template>
    <div>
      <!-- Support banner -->
      <div class="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-md">
        <div class="flex flex-col md:flex-row justify-between items-center">
            <div class="flex items-start gap-3">
                <div class="flex-shrink-0">
                  <span class="inline-flex items-center justify-center h-9 w-9 rounded-full bg-amber-600 text-white">
                    <Headphones class="w-5 h-5" />
                  </span>
                </div>
                <div class="flex-1">
                  <p class="text-sm font-semibold text-amber-800">
                    Need faster approval?
                  </p>
                  <p class="text-sm text-amber-700 mt-1">
                    Contact our support team to speed up your order approval and get your tracking ID faster.
                  </p>
                </div>
            </div>

            <div class="flex justify-end md:m-0 m-4">
                <button
                  type="button"
                  @click="openTawkChat"
                  class="shrink-0 bg-amber-600 hover:bg-amber-700 text-white px-3 py-2 rounded-lg text-xs font-medium flex items-center gap-1 transition"
                >
                  Contact Support
                </button>
            </div>
        </div>
      </div>
  
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="md:text-2xl text-xl font-bold text-gray-800">My Gold Orders</h2>
          <p class="text-gray-500">Track gold purchases and their status</p>
        </div>
        <NuxtLink
          to="/dashboard/gold"
          class="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
          text-white px-4 py-2 rounded-lg flex justify-center items-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <Plus class="w-4 h-4" />
          <span class="text-xs">Buy More</span>
        </NuxtLink>
      </div>
  
      <div v-if="loading" class="space-y-3">
        <div v-for="i in 4" :key="i" class="bg-white rounded-xl shadow border border-gray-100 p-5">
          <div class="skeleton h-5 w-40 mb-2"></div>
          <div class="skeleton h-4 w-28"></div>
        </div>
      </div>
  
      <div v-else-if="orders.length === 0" class="bg-white rounded-xl shadow border border-gray-100 p-10 text-center">
        <Coins class="w-12 h-12 text-amber-400 mx-auto mb-3" />
        <h3 class="font-semibold text-gray-800">No gold orders yet</h3>
        <p class="text-sm text-gray-500 mt-1">Your gold purchases will appear here.</p>
        <NuxtLink to="/dashboard/gold" class="inline-block mt-4 bg-amber-500 hover:bg-amber-600 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Buy Gold
        </NuxtLink>
      </div>
  
      <div v-else class="space-y-3">
        <div
          v-for="order in orders"
          :key="order._id || order.id"
          class="bg-white rounded-xl shadow-md border border-gray-100 p-5 hover:shadow-lg transition"
        >
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div class="flex items-start gap-3">
              <div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <Coins class="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p class="font-bold text-gray-800">{{ order.grams }}g Gold</p>
                <p class="text-xs text-gray-500">
                  {{ new Date(order.createdAt).toLocaleString() }}
                </p>
                <p class="text-sm mt-1">
                  Total: <strong class="text-amber-700">${{ Number(order.totalUSD).toFixed(2) }}</strong>
                </p>
              </div>
            </div>
  
            <div class="md:text-right">
              <span
                class="inline-block px-3 py-1 rounded-full text-xs font-medium"
                :class="statusClass(order.status)"
              >
                {{ order.status }}
              </span>
              <div v-if="order.trackingId" class="mt-2">
                <p class="text-xs text-gray-500">Tracking ID</p>
                <p class="font-mono text-sm font-semibold text-gray-800">{{ order.trackingId }}</p>
              </div>
  
              <!-- Per-order support nudge for pending orders -->
              <div
                v-if="isPending(order.status)"
                class="mt-3 md:flex md:justify-end"
              >
                <NuxtLink
                  to="/dashboard/support"
                  class="inline-flex items-center gap-1.5 text-xs text-amber-700 bg-amber-50 hover:bg-amber-100 border border-amber-200 px-3 py-1.5 rounded-full transition"
                >
                  <MessageCircle class="w-3.5 h-3.5" />
                  Contact support for faster approval
                </NuxtLink>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Bottom support CTA -->
      <div
        v-if="orders.some(o => isPending(o.status))"
        class="mt-6 bg-gradient-to-r from-amber-500 to-amber-600 rounded-xl p-5 text-white flex flex-col md:flex-row md:items-center md:justify-between gap-3 shadow-lg"
      >
        <div class="flex items-center gap-3">
          <div class="w-10 h-10 rounded-full bg-white/20 flex items-center justify-center shrink-0">
            <Headphones class="w-5 h-5" />
          </div>
          <div>
            <p class="font-semibold">Waiting for tracking ID?</p>
            <p class="text-xs text-amber-50">Contact support to get your order approved faster.</p>
          </div>
        </div>
        <NuxtLink
          to="/dashboard/support"
          class="bg-white text-amber-700 hover:bg-amber-50 px-4 py-2 rounded-lg text-sm font-semibold flex items-center justify-center gap-2 transition"
        >
          <MessageCircle class="w-4 h-4" />
          Chat with Support
        </NuxtLink>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { Coins, Plus, Headphones, MessageCircle } from 'lucide-vue-next'
  import { fetchUserGoldOrders } from '~/composables/actions/gold'
  
  const pinia = useStore()
  const loading = ref(true)
  
  const orders = computed(() => pinia.state.userGoldOrders || [])

  const openTawkChat = () => {
  // Ensure Tawk_API is loaded
  if (window.Tawk_API && typeof window.Tawk_API.toggle === 'function') {
    window.Tawk_API.toggle()
  } else {
    console.warn('Tawk widget is not loaded yet')
  }
}
  
  const isPending = (status = '') =>
    String(status).toLowerCase().trim() === 'pending admin approval'
  
  const statusClass = (status = '') => {
    const s = String(status).toLowerCase().trim()
    if (s === 'pending admin approval') return 'bg-yellow-100 text-yellow-700'
    if (s === 'approved')               return 'bg-green-100 text-green-700'
    if (s === 'rejected')               return 'bg-red-100 text-red-700'
    if (s === 'completed')              return 'bg-blue-100 text-blue-700'
    return 'bg-gray-100 text-gray-700'
  }
  
  onMounted(async () => {
    await fetchUserGoldOrders()
    loading.value = false
  })
  </script>
  
  <style scoped>
  .skeleton {
    background: #e5e7eb;
    border-radius: 6px;
    position: relative;
    overflow: hidden;
  }
  .skeleton::after {
    content: "";
    position: absolute;
    inset: 0;
    transform: translateX(-100%);
    background: linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent);
    animation: shimmer 1.2s infinite;
  }
  @keyframes shimmer { 100% { transform: translateX(100%); } }
  </style>