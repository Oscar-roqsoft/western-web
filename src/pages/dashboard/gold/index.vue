<template>
    <div>
      <!-- Announcement Banner -->
      <div
        v-if="showBanner"
        class="bg-amber-50 border-l-4 border-amber-500 p-4 mb-6 rounded-md relative"
      >
        <div class="flex items-center justify-between">
          <div class="flex items-center">
            <div class="flex-shrink-0">
              <span class="inline-flex items-center justify-center h-8 w-8 rounded-full bg-amber-600 text-white text-xs font-medium">
                Au
              </span>
            </div>
            <div class="ml-3">
              <p class="text-sm text-amber-700">
                Gold trading is live — buy physical-backed gold using your wallet balance.
              </p>
            </div>
          </div>
          <button @click="showBanner = false" class="text-amber-500 hover:text-amber-700">
            <X class="w-5 h-5" />
          </button>
        </div>
      </div>
  
      <!-- Header -->
      <div class="flex justify-between items-center mb-6">
        <div>
          <h2 class="md:text-2xl text-xl font-bold text-gray-800">Gold Trading</h2>
          <p class="text-gray-500">Buy gold directly from your wallet balance</p>
        </div>
        <NuxtLink
          to="/dashboard/gold/orders"
          class="bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
          text-white px-4 py-2 rounded-lg flex justify-center items-center gap-2 transition-all shadow-md hover:shadow-lg"
        >
          <History class="w-4 h-4" />
          <span class="text-xs">My Orders</span>
        </NuxtLink>
      </div>
  
      <!-- Price + Balance -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <!-- Wallet Balance -->
        <div class="bg-white rounded-xl shadow-md border border-gray-100 p-5 relative overflow-hidden">
          <div class="absolute top-0 right-0 w-32 h-32 bg-blue-100 opacity-50 rounded-full -mt-10 -mr-10"></div>
          <div class="relative">
            <div class="flex items-center gap-2 mb-2 text-gray-500">
              <Wallet class="w-5 h-5 text-blue-500" />
              <span class="font-medium">Wallet Balance</span>
              <button class="ml-auto text-gray-400 hover:text-gray-600" @click="toggleBalance">
                <component :is="balanceVisible ? Eye : EyeOff" class="w-5 h-5" />
              </button>
            </div>
  
            <div v-if="isFetchingBal" class="space-y-2">
              <div class="skeleton h-8 w-40"></div>
              <div class="skeleton h-3 w-32"></div>
            </div>
            <div v-else>
              <p class="text-sm text-gray-500">Available to spend</p>
              <h3 class="text-3xl font-bold mt-2 bg-gradient-to-r from-blue-600 to-blue-500 bg-clip-text text-transparent">
                {{ balanceVisible ? `$${walletBalance.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2})}` : '****' }}
              </h3>
            </div>
  
            <div class="flex items-center mt-2 text-blue-500 text-sm">
              <CheckCircle class="w-4 h-4 mr-1" />
              <span>Ready for gold purchase</span>
            </div>
          </div>
        </div>
  
        <!-- Gold Price -->
        <div class="bg-white rounded-xl shadow-md border border-gray-100 p-5 relative overflow-hidden md:col-span-2">
          <div class="absolute top-0 right-0 w-40 h-40 bg-amber-100 opacity-50 rounded-full -mt-12 -mr-12"></div>
          <div class="relative">
            <div class="flex items-center gap-2 mb-2 text-gray-500">
              <Coins class="w-5 h-5 text-amber-500" />
              <span class="font-medium">Gold Spot Price (per gram)</span>
              <span class="ml-auto text-xs flex items-center gap-1">
                <span class="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
                Live
              </span>
            </div>
  
            <div v-if="isFetchingGold" class="space-y-2">
              <div class="skeleton h-8 w-48"></div>
              <div class="skeleton h-3 w-32"></div>
            </div>
            <div v-else class="flex items-end gap-4">
              <div>
                <h3 class="text-3xl font-bold text-amber-600">
                  ${{ goldPrice.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2}) }}
                </h3>
                <p class="text-xs text-gray-400 mt-1">≈ 1 gram · XAU/USD</p>
              </div>
              <div class="ml-auto text-right">
                <p class="text-xs text-gray-500">24h Change</p>
                <strong :class="goldChange >= 0 ? 'text-green-600' : 'text-red-600'" class="text-lg">
                  {{ goldChange >= 0 ? '+' : '' }}{{ goldChange.toFixed(2) }}%
                </strong>
              </div>
            </div>
  
            <div class="grid grid-cols-3 gap-3 mt-4 text-xs">
              <div class="bg-gray-50 rounded-lg p-2 text-center">
                <p class="text-gray-400">1g</p>
                <p class="font-semibold">${{ goldPrice.toFixed(2) }}</p>
              </div>
              <div class="bg-gray-50 rounded-lg p-2 text-center">
                <p class="text-gray-400">10g</p>
                <p class="font-semibold">${{ (goldPrice * 10).toFixed(2) }}</p>
              </div>
              <div class="bg-gray-50 rounded-lg p-2 text-center">
                <p class="text-gray-400">1 oz</p>
                <p class="font-semibold">${{ (goldPrice * 31.1).toFixed(2) }}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Buy Card -->
      <div class="bg-white rounded-xl shadow-md border border-gray-100 p-6 mb-6">
        <div class="flex items-center gap-2 mb-4">
          <ShoppingCart class="w-5 h-5 text-amber-600" />
          <h3 class="text-lg font-bold text-gray-800">Buy Gold</h3>
        </div>
  
        <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label class="block text-sm font-medium text-gray-700 mb-2">Amount (grams)</label>
            <div class="relative">
              <input
                v-model.number="goldAmount"
                type="number"
                min="1"
                step="0.1"
                placeholder="e.g. 10"
                class="w-full border border-gray-200 rounded-lg px-4 py-3 pr-20 focus:ring-2 focus:ring-amber-400 focus:border-amber-400 outline-none"
              />
              <span class="absolute right-4 top-1/2 -translate-y-1/2 text-sm text-gray-400">grams</span>
            </div>
  
            <div class="flex flex-wrap gap-2 mt-3">
              <button
                v-for="amt in quickAmounts"
                :key="amt"
                @click="goldAmount = amt"
                class="px-3 py-1.5 text-xs rounded-full border border-gray-200 hover:bg-amber-50 hover:border-amber-300 transition"
              >
                {{ amt }}g
              </button>
            </div>
          </div>
  
          <div class="bg-amber-50 rounded-xl p-4 flex flex-col justify-between">
            <div>
              <p class="text-xs text-gray-500">Total Cost</p>
              <h3 class="text-2xl font-bold text-amber-700">
                ${{ totalCost.toLocaleString(undefined,{minimumFractionDigits:2, maximumFractionDigits:2}) }}
              </h3>
              <p class="text-xs text-gray-400 mt-1">
                {{ goldAmount || 0 }}g × ${{ goldPrice.toFixed(2) }}/g
              </p>
            </div>
            <p v-if="insufficientFunds" class="text-xs text-red-600 mt-2">Insufficient wallet balance</p>
          </div>
        </div>
  
        <button
          @click="showBuyModal = true"
          :disabled="!canBuy"
          class="mt-6 w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
          text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition shadow-lg
          disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <ShoppingCart class="w-5 h-5" />
          Buy Gold
        </button>
      </div>
  
      <!-- How it works -->
      <div class="bg-white rounded-xl shadow-md border border-gray-100 p-6">
        <h3 class="text-lg font-bold text-gray-800 mb-4">How it works</h3>
        <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div v-for="(step, i) in steps" :key="i" class="flex gap-3">
            <div class="w-8 h-8 rounded-full bg-amber-100 text-amber-700 flex items-center justify-center font-bold text-sm shrink-0">
              {{ i + 1 }}
            </div>
            <div>
              <p class="font-medium text-sm text-gray-800">{{ step.title }}</p>
              <p class="text-xs text-gray-500 mt-1">{{ step.desc }}</p>
            </div>
          </div>
        </div>
      </div>
  
      <!-- Confirm Modal -->
      <div v-if="showBuyModal" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative animate-fade">
          <button @click="showBuyModal = false" class="absolute right-4 top-4 text-gray-400 hover:text-black">
            <X class="w-5 h-5" />
          </button>
  
          <div class="flex items-center gap-3 mb-6">
            <div class="w-14 h-14 rounded-full bg-amber-100 flex items-center justify-center">
              <Coins class="w-7 h-7 text-amber-600" />
            </div>
            <div>
              <h2 class="text-xl font-bold">Confirm Gold Purchase</h2>
              <p class="text-sm text-gray-500">Review before submitting</p>
            </div>
          </div>
  
          <div class="space-y-3">
            <div class="bg-gray-50 rounded-xl p-4 flex justify-between items-center">
              <span class="text-sm text-gray-500">Gold amount</span>
              <strong class="text-lg">{{ goldAmount }}g</strong>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex justify-between items-center">
              <span class="text-sm text-gray-500">Price / gram</span>
              <strong class="text-lg">${{ goldPrice.toFixed(2) }}</strong>
            </div>
            <div class="bg-amber-50 rounded-xl p-4 flex justify-between items-center">
              <span class="text-sm text-amber-700">Total cost</span>
              <strong class="text-lg text-amber-700">${{ totalCost.toFixed(2) }}</strong>
            </div>
            <div class="bg-gray-50 rounded-xl p-4 flex justify-between items-center">
              <span class="text-sm text-gray-500">Balance after</span>
              <strong class="text-lg">${{ (walletBalance - totalCost).toFixed(2) }}</strong>
            </div>
          </div>
  
          <p class="text-xs text-gray-400 mt-4">
            Once submitted, your order is sent to the admin for approval and tracking ID assignment.
          </p>
  
          <button
            @click="confirmPurchase"
            :disabled="submitting"
            class="mt-6 w-full bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700
            text-white py-3 rounded-xl font-semibold flex items-center justify-center gap-2 transition shadow-lg
            disabled:opacity-50"
          >
            <Loader2 v-if="submitting" class="w-5 h-5 animate-spin" />
            <CheckCircle v-else class="w-5 h-5" />
            {{ submitting ? 'Submitting…' : 'Confirm Purchase' }}
          </button>
        </div>
      </div>
  
      <!-- Success Modal -->
      <div v-if="successOrder" class="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <div class="bg-white rounded-2xl w-full max-w-md p-6 shadow-xl relative text-center">
          <div class="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-4">
            <CheckCircle class="w-8 h-8 text-green-600" />
          </div>
          <h2 class="text-xl font-bold text-gray-800">Order Submitted!</h2>
          <p class="text-sm text-gray-500 mt-1">
            Your gold purchase is pending admin approval.
          </p>
  
          <div class="bg-amber-50 rounded-xl p-4 my-5 text-left">
            <p class="text-xs text-gray-500">Order Reference</p>
            <p class="font-mono font-bold text-amber-700 text-lg">
              {{ successOrder.order?._id?.slice(-10)?.toUpperCase() || successOrder.order?.id || 'PENDING' }}
            </p>
            <p class="text-xs text-gray-500 mt-2">Status</p>
            <p class="text-sm font-medium">{{ successOrder.order?.status || 'Pending Admin Approval' }}</p>
            <p class="text-xs text-gray-500 mt-2">Tracking ID</p>
            <p class="text-sm font-medium text-gray-400 italic">
              {{ successOrder.order?.trackingId || 'Will be assigned by admin' }}
            </p>
          </div>
  
          <div class="flex gap-3">
            <NuxtLink
              to="/dashboard/gold/orders"
              class="flex-1 bg-white border border-gray-200 hover:bg-gray-50 py-3 rounded-xl font-semibold text-gray-700 text-center"
            >
              View Orders
            </NuxtLink>
            <button
              @click="resetAfterSuccess"
              class="flex-1 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 hover:to-amber-700 text-white py-3 rounded-xl font-semibold"
            >
              Done
            </button>
          </div>
        </div>
      </div>
    </div>
  </template>
  
  <script setup>
  import { ref, computed, onMounted } from 'vue'
  import {
    X, Wallet, Eye, EyeOff, CheckCircle, Coins,
    ShoppingCart, History, Loader2
  } from 'lucide-vue-next'
  import { fetchGoldPrice, submitGoldOrder } from '~/composables/actions/gold'
  import { fetchCryptoBal } from '~/composables/actions/index'

  definePageMeta({
  middleware: ['auth', 'goldAccess']   // auth = your existing auth middleware
})
  
  const pinia = useStore()
  const showBanner = ref(true)
  const balanceVisible = ref(true)
  const goldAmount = ref(0)
  const showBuyModal = ref(false)
  const submitting = ref(false)
  const successOrder = ref(null)
  
  const quickAmounts = [1, 5, 10, 25, 50]
  const steps = [
    { title: 'Enter amount', desc: 'Choose how many grams of gold you want to buy.' },
    { title: 'Confirm purchase', desc: 'Wallet balance is used to pay for the gold.' },
    { title: 'Admin assigns tracking ID', desc: 'Track your gold order with your unique ID.' }
  ]
  
  const isFetchingGold = computed(() => pinia.state.isFetchingGold)
  const isFetchingBal = computed(() => pinia.state.isFetchingCryptobal)
  const goldPrice = computed(() => Number(pinia.state.goldPrice?.price || 0))
  const goldChange = computed(() => Number(pinia.state.goldPrice?.change24h || 0))
  const walletBalance = computed(() => Number(pinia.state.cryptoBalance?.totalBalanceUSD || 0))
  
  const totalCost = computed(() => Number(goldAmount.value || 0) * goldPrice.value)
  const insufficientFunds = computed(() => totalCost.value > walletBalance.value)
  const canBuy = computed(() => goldAmount.value > 0 && !insufficientFunds.value && goldPrice.value > 0)
  
  const toggleBalance = () => { balanceVisible.value = !balanceVisible.value }
  
  const confirmPurchase = async () => {
    submitting.value = true
    try {
      const res = await submitGoldOrder({
        grams: goldAmount.value,
        pricePerGram: goldPrice.value,
        totalUSD: totalCost.value
      })
      if (res.success) {
        successOrder.value = { order: res.order }
        showBuyModal.value = false
      }
    } finally {
      submitting.value = false
    }
  }
  
  const resetAfterSuccess = () => {
    successOrder.value = null
    goldAmount.value = 0
  }
  
  onMounted(async () => {
    await fetchGoldPrice()
    if (!pinia.state.cryptoBalance || Object.keys(pinia.state.cryptoBalance).length === 0) {
      await fetchCryptoBal()
    }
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
  @keyframes fade { from { opacity: 0; transform: scale(0.97); } to { opacity: 1; transform: scale(1); } }
  .animate-fade { animation: fade 0.2s ease; }
  </style>