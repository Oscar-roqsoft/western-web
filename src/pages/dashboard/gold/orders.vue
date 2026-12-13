<template>
    <div>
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
            </div>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { Coins, Plus } from 'lucide-vue-next'
  import { fetchUserGoldOrders } from '~/composables/actions/gold'
  
  const pinia = useStore()
  const loading = ref(true)
  
  const orders = computed(() => pinia.state.userGoldOrders || [])
  
  const statusClass = (status = '') => {
    const s = status.toLowerCase()
    if (s.includes('pending')) return 'bg-yellow-100 text-yellow-700'
    if (s.includes('approv')) return 'bg-green-100 text-green-700'
    if (s.includes('reject')) return 'bg-red-100 text-red-700'
    if (s.includes('complete')) return 'bg-blue-100 text-blue-700'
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