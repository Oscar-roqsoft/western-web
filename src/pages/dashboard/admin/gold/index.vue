<template>
    <div>
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="md:text-2xl text-xl font-bold text-gray-800">Gold Orders (Admin)</h2>
          <p class="text-gray-500">Approve or reject user gold purchases</p>
        </div>
        <button
          @click="refresh"
          class="bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700
          text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all shadow-md hover:shadow-lg text-xs"
        >
          <RefreshCcw class="w-4 h-4" />
          Refresh
        </button>
      </div>
  
      <div v-if="loading" class="space-y-3">
        <div v-for="i in 5" :key="i" class="bg-white rounded-xl shadow border border-gray-100 p-5">
          <div class="skeleton h-5 w-56 mb-2"></div>
          <div class="skeleton h-4 w-40"></div>
        </div>
      </div>
  
      <div v-else-if="orders.length === 0" class="bg-white rounded-xl shadow border border-gray-100 p-10 text-center">
        <p class="text-gray-500">No gold orders yet.</p>
      </div>
  
      <div v-else class="space-y-3">
        <div
          v-for="order in orders"
          :key="order._id || order.id"
          class="bg-white rounded-xl shadow-md border border-gray-100 p-5"
        >
          <div class="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div class="flex items-start gap-3">
              <div class="w-12 h-12 rounded-full bg-amber-100 flex items-center justify-center shrink-0">
                <Coins class="w-6 h-6 text-amber-600" />
              </div>
              <div>
                <p class="font-bold text-gray-800">
                  {{ order.user?.name || order.userName || 'User' }}
                  <span class="text-xs font-normal text-gray-400">· {{ order.user?.email || order.email || '' }}</span>
                </p>
                <p class="text-sm">{{ order.grams }}g @ ${{ Number(order.pricePerGram).toFixed(2) }}/g</p>
                <p class="text-sm">
                  Total: <strong class="text-amber-700">${{ Number(order.totalUSD).toFixed(2) }}</strong>
                </p>
                <p class="text-xs text-gray-400 mt-1">{{ new Date(order.createdAt).toLocaleString() }}</p>
              </div>
            </div>
  
            <div class="md:text-right">
              <span
                class="inline-block px-3 py-1 rounded-full text-xs font-medium mb-2"
                :class="statusClass(order.status)"
              >
                {{ order.status }}
              </span>
  
              <div v-if="!isProcessed(order.status)" class="flex gap-2 md:justify-end">
                <button
                  @click="openApprove(order)"
                  class="px-3 py-1.5 text-xs bg-green-500 hover:bg-green-600 text-white rounded-lg flex items-center gap-1"
                >
                  <Check class="w-3 h-3" /> Approve
                </button>
                <button
                  @click="handleReject(order)"
                  class="px-3 py-1.5 text-xs bg-red-500 hover:bg-red-600 text-white rounded-lg flex items-center gap-1"
                >
                  <X class="w-3 h-3" /> Reject
                </button>
              </div>
              <div v-else-if="order.trackingId" class="text-xs">
                <p class="text-gray-500">Tracking ID</p>
                <p class="font-mono font-semibold">{{ order.trackingId }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Approve Modal -->
      <div v-if="showApprove" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative">
          <button @click="showApprove = false" class="absolute right-4 top-4 text-gray-400 hover:text-black">
            <X class="w-5 h-5" />
          </button>
          <h2 class="text-xl font-bold mb-4">Approve Gold Order</h2>
          <p class="text-sm text-gray-500 mb-4">
            Assign a tracking ID for this order. The user will see it on their orders page.
          </p>
          <label class="text-sm font-medium text-gray-700 block mb-2">Tracking ID</label>
          <input
            v-model="trackingId"
            type="text"
            placeholder="e.g. GOLD-A1B2C3D4"
            class="w-full border border-gray-200 rounded-lg px-4 py-3 focus:ring-2 focus:ring-green-400 outline-none"
          />
          <button
            @click="confirmApprove"
            :disabled="!trackingId || approving"
            class="mt-4 w-full bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700
            text-white py-3 rounded-xl font-semibold disabled:opacity-50"
          >
            {{ approving ? 'Approving…' : 'Approve & Assign Tracking ID' }}
          </button>
        </div>
      </div>
    </div>
  </template>
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import { Coins, Check, X, RefreshCcw } from 'lucide-vue-next'
  import {
    fetchAllGoldOrders,
    approveUserGoldOrder,
    rejectUserGoldOrder
  } from '~/composables/actions/gold'
  
  const pinia = useStore()
  const loading = ref(true)
  const showApprove = ref(false)
  const approving = ref(false)
  const trackingId = ref('')
  const activeOrder = ref(null)
  
  const orders = computed(() => pinia.state.allGoldOrders || [])
  
  /* Only these exact statuses are processed. */
  const isProcessed = (status = '') => {
    const s = String(status).toLowerCase().trim()
    return s === 'approved' || s === 'rejected' || s === 'completed'
  }
  
  /* Alternatively — preferred: explicit pending check. */
  const isPending = (status = '') =>
    String(status).toLowerCase().trim() === 'pending admin approval'
  
  const statusClass = (status = '') => {
    const s = String(status).toLowerCase().trim()
    if (s === 'pending admin approval') return 'bg-yellow-100 text-yellow-700'
    if (s === 'approved') return 'bg-green-100 text-green-700'
    if (s === 'rejected') return 'bg-red-100 text-red-700'
    return 'bg-gray-100 text-gray-700'
  }
  
  const refresh = async () => {
    loading.value = true
    await fetchAllGoldOrders()
    loading.value = false
  }
  
  const openApprove = (order) => {
    activeOrder.value = order
    trackingId.value = order.trackingId || ''
    showApprove.value = true
  }
  
  const confirmApprove = async () => {
    if (!activeOrder.value || !trackingId.value) return
    approving.value = true
    try {
      const ok = await approveUserGoldOrder(
        activeOrder.value._id || activeOrder.value.id,
        trackingId.value
      )
      if (ok) showApprove.value = false
    } finally {
      approving.value = false
    }
  }
  
  const handleReject = async (order) => {
    if (!confirm('Reject this order and refund the user?')) return
    await rejectUserGoldOrder(order._id || order.id)
  }
  
  onMounted(async () => {
    await refresh()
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