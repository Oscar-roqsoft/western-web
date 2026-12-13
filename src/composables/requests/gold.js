import { useStore } from '@/stores'
import { baseURL } from '@/composables/configs'
import { asyncRequest } from '@/composables/mixins'

export const getGoldPrice = async () => {
  const pinia = useStore()
  const url = `${baseURL}/gold/price`
  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    }
  }
  return await asyncRequest(url, options)
}

export const getGoldPackages = async () => {
  const pinia = useStore()
  const url = `${baseURL}/gold/packages`
  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    }
  }
  return await asyncRequest(url, options)
}

export const createGoldOrder = async (payload) => {
  const pinia = useStore()
  const url = `${baseURL}/gold/order`
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    },
    body: JSON.stringify(payload)
  }
  return await asyncRequest(url, options)
}

export const getUserGoldOrders = async () => {
  const pinia = useStore()
  const url = `${baseURL}/gold/orders`
  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    }
  }
  return await asyncRequest(url, options)
}

export const getAllGoldOrders = async () => {
  const pinia = useStore()
  const url = `${baseURL}/gold/admin/orders`
  const options = {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    }
  }
  return await asyncRequest(url, options)
}

export const approveGoldOrder = async (id, trackingId) => {
  const pinia = useStore()
  const url = `${baseURL}/gold/admin/approve/${id}`
  const options = {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    },
    body: JSON.stringify({ trackingId })
  }
  return await asyncRequest(url, options)
}

export const rejectGoldOrder = async (id) => {
  const pinia = useStore()
  const url = `${baseURL}/gold/admin/reject/${id}`
  const options = {
    method: 'PATCH',
    headers: {
      'Content-Type': 'application/json',
      'Authorization': `Bearer ${pinia.state.user?.token}`
    }
  }
  return await asyncRequest(url, options)
}