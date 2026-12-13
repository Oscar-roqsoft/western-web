import {
    getGoldPrice,
    getGoldPackages,
    createGoldOrder,
    getUserGoldOrders,
    getAllGoldOrders,
    approveGoldOrder,
    rejectGoldOrder
  } from '@/composables/requests/gold'
  import { useStore } from '@/stores'
  import { useNotify } from '@/composables/useNotify'
  
  /* ---------- PRICE ---------- */
  export const fetchGoldPrice = async () => {
    const pinia = useStore()
    try {
      pinia.state.isFetchingGold = true
      const data = await getGoldPrice()
  
      if (data.success) {
        pinia.setGoldPrice({
          price: Number(data.data?.price || 0),
          change24h: Number(data.data?.change24h || 0),
          updatedAt: data.data?.updatedAt || new Date().toISOString()
        })
      } else {
        console.log(data.message || 'Failed to fetch gold price')
      }
    } catch (error) {
      console.error('Error fetching gold price:', error)
    } finally {
      pinia.state.isFetchingGold = false
    }
  }
  
  /* ---------- PACKAGES (optional) ---------- */
  export const fetchGoldPackages = async () => {
    const pinia = useStore()
    try {
      const data = await getGoldPackages()
      if (data.success) pinia.setGoldPackages(data.data?.packages || [])
    } catch (error) {
      console.error('Error fetching gold packages:', error)
    }
  }
  
  /* ---------- USER ORDERS ---------- */
  export const fetchUserGoldOrders = async () => {
    const pinia = useStore()
    try {
      const data = await getUserGoldOrders()
      if (data.success) pinia.setUserGoldOrders(data.data?.orders || [])
      else console.log(data.message || 'Failed to fetch gold orders')
    } catch (error) {
      console.error('Error fetching gold orders:', error)
    }
  }
  
  /* ---------- CREATE ORDER ---------- */
  export const submitGoldOrder = async (payload) => {
    const pinia = useStore()
    const notify = useNotify()
  
    try {
      const data = await createGoldOrder(payload)
  
      if (data.success) {
        // Update local balance optimistically
        const current = Number(pinia.state.cryptoBalance?.totalBalanceUSD || 0)
        pinia.setCryptoBalance({
          ...pinia.state.cryptoBalance,
          totalBalanceUSD: Math.max(0, current - Number(payload.totalUSD || 0))
        })
  
        // Refresh orders so the user sees the new one
        await fetchUserGoldOrders()
  
        return {
          success: true,
          order: data.data?.order || null,
          message: data.message || 'Gold order submitted to admin'
        }
      }
  
      return { success: false, message: data.message || 'Failed to submit order' }
    } catch (error) {
      console.error('Error submitting gold order:', error)
      notify?.('Error submitting gold order', false)
      return { success: false, message: 'Network error' }
    }
  }
  
  /* ---------- ADMIN ---------- */
  export const fetchAllGoldOrders = async () => {
    const pinia = useStore()
    try {
      const data = await getAllGoldOrders()
      if (data.success) pinia.setAllGoldOrders(data.data?.orders || [])
    } catch (error) {
      console.error('Error fetching all gold orders:', error)
    }
  }
  
  export const approveUserGoldOrder = async (id, trackingId) => {
    const pinia = useStore()
    const notify = useNotify()
    try {
      const data = await approveGoldOrder(id, trackingId)
      if (data.success) {
        await fetchAllGoldOrders()
        notify?.('Order approved & tracking ID assigned')
        return true
      }
      notify?.(data.message || 'Approval failed', false)
      return false
    } catch (e) {
      notify?.('Error approving order', false)
      return false
    }
  }
  
  export const rejectUserGoldOrder = async (id) => {
    const pinia = useStore()
    const notify = useNotify()
    try {
      const data = await rejectGoldOrder(id)
      if (data.success) {
        await fetchAllGoldOrders()
        await fetchCryptoBal?.() // refresh balance after refund
        notify?.('Order rejected & refunded')
        return true
      }
      notify?.(data.message || 'Rejection failed', false)
      return false
    } catch (e) {
      notify?.('Error rejecting order', false)
      return false
    }
  }