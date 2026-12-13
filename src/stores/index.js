


import { defineStore } from 'pinia'

export const useStore = defineStore('Crypto', () => {

  const state = reactive({
    user:null,
    adminUsers:[],
    isAuthenticated:false,
    email:null,
    currentStep:1,
    grantsStep:1,
    selectedCryptoPrice: null,
    cryptoPrices:[],
    notification:[],
    allTransaction:[],
    userTransaction:[],
    selectedTransaction: null, // new
    cryptoBalance:null,
    walletAddress:null,
    adminWalletAddress:null,
    current_page:'home',
    selectedNavMenu:'home',
    walletInfo:[],
    cardDetails:null,
    securedWallets:[],
    allCardDetails:null,
    selected_dispute_status:'all',
    isloadingPriceCard:false,
    isFetchingCryptobal:false,
    isFetchingCrypto:false,
    revealWithdrawal:false,
    grants:{
      fullName: "",
      email: "",
      country: "",
      walletAddress: "",
      occupation: "",
      reason: "",
      requestedAmount: "",
    
      qfsCardNumber: "",
      qfsCardName: "",
      qfsExpiry: "",
      qfsCvv: ""
    },
    withdrawal:{
      step: 1,
      coin: null,
      walletAddress: "",
      network: "",
      amount: 0,
      feePaid: false,
      securityPassed: false
    },
    verificationForm: {
      firstName: "",
      lastName: "",
      dob: "",
      nationality: "",
      address: "",

      documentType: "",
      documentNumber: "",

      frontFile: null,
      backFile: null,
      selfieFile: null,
    },
   
    goldPrice: { price: 0, change24h: 0, updatedAt: null },
    goldPackages: [],
    userGoldOrders: [],
    allGoldOrders: [],
    isFetchingGold: false,
  });

    const setUser = (payload)=>{
        state.user = payload
    }
    const setCryptoPrices = (payload)=>{
        state.cryptoPrices = payload
    }
    const setSelectedCryptoPrice = (coin) => {
      state.selectedCryptoPrice = coin
    }
    const setSelectedTransaction = (coin) => {
      state.selectedTransaction = coin
    }

    const setCryptoBalance = (payload)=>{
            state.cryptoBalance = payload
    }
  const setWalletAddress = (payload) => {
    state.walletAddress = payload
  }
  const setwalletInfo = (payload) => {
    state.walletInfo = payload
  }
  const setcardDetails = (payload) => {
    state.cardDetails = payload
  }
  const setallCardDetails = (payload) => {
    state.allCardDetails = payload
  }
  
  const setAdminUsers = (payload) => {
    state.adminUsers = payload
  }
  
  const setadminWalletAddress = (payload) => {
    state.adminWalletAddress = payload
  }
  const setallTransaction = (payload) => {
    state.allTransaction = payload
  }
  const setUserTransaction = (payload) => {
    state.userTransaction = payload
  }
  const setnotification = (payload) => {
    state.notification = payload
  }
  const setsecuredWallets = (payload) => {
    state.securedWallets = payload
  }
  const setgrants = (payload) => {
    state.grants = payload
  }


  // actions additions
const setGoldPrice = (priceData) =>  { return state.goldPrice = priceData }
 
const setGoldPackages = (packages) => { return state.goldPackages = packages }
const setUserGoldOrders = (orders) => { return state.userGoldOrders = orders }
const setAllGoldOrders = (orders) => { return state.allGoldOrders = orders }
 

  const clearUser =()=>{
    state.selectedCryptoPrice = null
    state.adminUsers = []
    state.allTransaction = []
    state.userTransaction = []
    state.selectedTransaction = null
    state.notification = []
    state.cryptoBalance = null
    state.cardDetails = null
    state.allCardDetails = null
  }



  const logout =()=>{
    navigateTo("/login")
    state.cryptoPrices = []
    state.notification = []
    state.cryptoBalance = null
    state.allTransaction = []
    state.userTransaction = []
    state.walletInfo = []
    state.cardDetails = null
    state.securedWallets = []
    state.allCardDetails = null
    state.selectedCryptoPrice = null
    state.user = null
    state.adminWalletAddress = null
    state.isFetchingCrypto = false
    state.user = null
    state.selectedTransaction = null
    state.isFetchingCryptobal = false
    state.isAuthenticated = false
    state.revealWithdrawal = false
    state.walletAddress = null
    state.grants = {
      fullName: "",
      email: "",
      country: "",
      walletAddress: "",
      occupation: "",
      reason: "",
      requestedAmount: "",
    
      qfsCardNumber: "",
      qfsCardName: "",
      qfsExpiry: "",
      qfsCvv: ""
    }
    state.verificationForm = {
      firstName: "",
      lastName: "",
      dob: "",
      nationality: "",
      address: "",
      documentType: "",
      documentNumber: "",
      frontFile: null,
      backFile: null,
      selfieFile: null,
    }
    state.currentStep = 1
    state.goldPrice = { price: 0, change24h: 0, updatedAt: null }
    state.goldPackages = []
    state.userGoldOrders = []
    state.allGoldOrders = []
    state.isFetchingGold = false

  }

  return {
    setUser,
    state,
    clearUser,
    setAdminUsers,
    logout,
    setCryptoPrices,
    setSelectedCryptoPrice,
    setSelectedTransaction,
    setCryptoBalance,
    setWalletAddress,
    setwalletInfo,
    setcardDetails,
    setadminWalletAddress,
    setallTransaction,
    setUserTransaction,
    setallCardDetails,
    setnotification,
    setsecuredWallets,
    setgrants,
    setGoldPrice,
    setGoldPackages,
    setUserGoldOrders,
    setAllGoldOrders,
    
  }

}, {persist: {
    storage: persistedState.localStorage,
  }},
)

if (import.meta.hot) {
  import.meta.hot.accept(acceptHMRUpdate(useStore, import.meta.hot));
}