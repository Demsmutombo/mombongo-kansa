import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import stocksApi from '@/api/stocks'

export const useStocksStore = defineStore('stocks', () => {
  // State
  const stocks = ref([])
  const stock = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allStocks = computed(() => stocks.value)
  const currentStock = computed(() => stock.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Stocks par statut
  const stocksActifs = computed(() => 
    stocks.value.filter(s => s.statut === true)
  )
  const stocksInactifs = computed(() => 
    stocks.value.filter(s => s.statut === false)
  )
  
  // Stocks en alerte (quantité <= seuil)
  const stocksEnAlerte = computed(() => 
    stocks.value.filter(s => {
      const quantite = parseFloat(s.quantiteStock || 0)
      const seuil = parseFloat(s.seuilAlerte || 0)
      return quantite <= seuil && s.statut === true
    })
  )
  
  // Stocks en rupture (quantité = 0)
  const stocksEnRupture = computed(() => 
    stocks.value.filter(s => parseFloat(s.quantiteStock || 0) === 0 && s.statut === true)
  )
  
  // Stocks avec stock suffisant
  const stocksSuffisants = computed(() => 
    stocks.value.filter(s => {
      const quantite = parseFloat(s.quantiteStock || 0)
      const seuil = parseFloat(s.seuilAlerte || 0)
      return quantite > seuil && s.statut === true
    })
  )
  
  // Statistiques
  const totalStocks = computed(() => stocks.value.length)
  const totalValeurStock = computed(() => 
    stocks.value.reduce((total, s) => {
      const quantite = parseFloat(s.quantiteStock || 0)
      const prixAchat = parseFloat(s.prixAchat || 0)
      return total + (quantite * prixAchat)
    }, 0)
  )
  
  const totalValeurVente = computed(() => 
    stocks.value.reduce((total, s) => {
      const quantite = parseFloat(s.quantiteStock || 0)
      const prixVente = parseFloat(s.prixVentHT || 0)
      return total + (quantite * prixVente)
    }, 0)
  )
  
  // Stocks par site
  const stocksParSite = computed(() => {
    const sites = {}
    stocks.value.forEach(stock => {
      const siteId = stock.idSite
      if (!sites[siteId]) {
        sites[siteId] = []
      }
      sites[siteId].push(stock)
    })
    return sites
  })
  
  // Stocks par article
  const stocksParArticle = computed(() => {
    const articles = {}
    stocks.value.forEach(stock => {
      const articleId = stock.idArticle
      if (!articles[articleId]) {
        articles[articleId] = []
      }
      articles[articleId].push(stock)
    })
    return articles
  })

  // Actions
  function setStocks(data) {
    stocks.value = data
  }

  function setStock(data) {
    stock.value = data
  }

  function setLoading(value) {
    loading.value = value
  }

  function setError(errorMessage) {
    error.value = errorMessage
  }

  function clearError() {
    error.value = null
  }

  /**
   * Récupérer tous les stocks
   */
  async function fetchStocks() {
    try {
      setLoading(true)
      clearError()
      
      console.log('📦 Récupération des stocks...')
      
      const response = await stocksApi.getStocks()
      let stocksData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (stocksData && !Array.isArray(stocksData)) {
        stocksData = [stocksData]
      }
      
      // Mapper les données si nécessaire
      if (Array.isArray(stocksData)) {
        stocksData = stocksData.map(stock => ({
          id: stock.idStock,
          idStock: stock.idStock,
          idArticle: stock.idArticle,
          idSite: stock.idSite,
          quantiteStock: parseFloat(stock.quantiteStock || 0),
          prixAchat: parseFloat(stock.prixAchat || 0),
          prixVentHT: parseFloat(stock.prixVentHT || 0),
          seuilAlerte: parseFloat(stock.seuilAlerte || 0),
          statut: stock.statut,
          dateCreation: stock.dateCreation,
          dateLastModification: stock.dateLastModification
        }))
      }
      
      console.log('✅ Stocks mappés:', stocksData.length)
      setStocks(stocksData || [])
      
      return stocksData
    } catch (err) {
      console.error('❌ Erreur fetchStocks:', err)
      setError(err.message)
      setStocks([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer un stock par ID
   */
  async function fetchStock(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await stocksApi.getStock(id)
      const stockData = {
        id: response.data.idStock,
        idStock: response.data.idStock,
        idArticle: response.data.idArticle,
        idSite: response.data.idSite,
        quantiteStock: parseFloat(response.data.quantiteStock || 0),
        prixAchat: parseFloat(response.data.prixAchat || 0),
        prixVentHT: parseFloat(response.data.prixVentHT || 0),
        seuilAlerte: parseFloat(response.data.seuilAlerte || 0),
        statut: response.data.statut,
        dateCreation: response.data.dateCreation,
        dateLastModification: response.data.dateLastModification
      }
      
      setStock(stockData)
      return stockData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer un nouveau stock
   */
  async function createStock(stockData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Création stock:', stockData)
      
      const response = await stocksApi.createStock(stockData)
      
      // Recharger la liste des stocks
      await fetchStocks()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Modifier un stock
   */
  async function updateStock(id, stockData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification stock:', id, stockData)
      
      const response = await stocksApi.updateStock(id, stockData)
      
      // Mettre à jour la liste locale
      const index = stocks.value.findIndex(s => s.id === id)
      if (index !== -1) {
        stocks.value[index] = {
          ...stocks.value[index],
          ...stockData,
          id: id,
          idStock: id
        }
      }
      
      // Mettre à jour le stock courante si c'est le même
      if (stock.value?.id === id) {
        setStock({ ...stock.value, ...stockData })
      }
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Supprimer un stock
   */
  async function deleteStock(id) {
    try {
      setLoading(true)
      clearError()
      
      await stocksApi.deleteStock(id)
      
      // Retirer de la liste locale
      stocks.value = stocks.value.filter(s => s.id !== id)
      
      // Réinitialiser le stock courant si c'est celui-ci
      if (stock.value?.id === id) {
        setStock(null)
      }
      
      return true
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Mettre à jour la quantité de stock
   */
  async function updateStockQuantity(id, nouvelleQuantite, operation = 'ajout') {
    try {
      setLoading(true)
      clearError()
      
      await stocksApi.updateStockQuantity(id, nouvelleQuantite, operation)
      
      // Mettre à jour localement
      const index = stocks.value.findIndex(s => s.id === id)
      if (index !== -1) {
        const currentStock = stocks.value[index]
        let quantiteFinale
        
        if (operation === 'ajout') {
          quantiteFinale = currentStock.quantiteStock + parseFloat(nouvelleQuantite)
        } else if (operation === 'retrait') {
          quantiteFinale = currentStock.quantiteStock - parseFloat(nouvelleQuantite)
        } else {
          quantiteFinale = parseFloat(nouvelleQuantite)
        }
        
        stocks.value[index].quantiteStock = quantiteFinale
        stocks.value[index].dateLastModification = new Date().toISOString()
      }
      
      return true
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Rechercher des stocks
   */
  async function searchStocks(searchParams) {
    try {
      setLoading(true)
      clearError()
      
      const response = await stocksApi.searchStocks(searchParams)
      let searchResults = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (searchResults && !Array.isArray(searchResults)) {
        searchResults = [searchResults]
      }
      
      // Mapper les résultats
      if (Array.isArray(searchResults)) {
        searchResults = searchResults.map(stock => ({
          id: stock.idStock,
          idStock: stock.idStock,
          idArticle: stock.idArticle,
          idSite: stock.idSite,
          quantiteStock: parseFloat(stock.quantiteStock || 0),
          prixAchat: parseFloat(stock.prixAchat || 0),
          prixVentHT: parseFloat(stock.prixVentHT || 0),
          seuilAlerte: parseFloat(stock.seuilAlerte || 0),
          statut: stock.statut,
          dateCreation: stock.dateCreation,
          dateLastModification: stock.dateLastModification
        }))
      }
      
      return searchResults
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Obtenir les stocks en alerte
   */
  async function fetchStocksEnAlerte() {
    try {
      setLoading(true)
      clearError()
      
      const stocksEnAlerte = await stocksApi.getStocksEnAlerte()
      return stocksEnAlerte
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Obtenir les stocks par site
   */
  async function fetchStocksBySite(siteId) {
    try {
      setLoading(true)
      clearError()
      
      const stocksDuSite = await stocksApi.getStocksBySite(siteId)
      return stocksDuSite
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Obtenir les stocks par article
   */
  async function fetchStocksByArticle(articleId) {
    try {
      setLoading(true)
      clearError()
      
      const stocksDeLArticle = await stocksApi.getStocksByArticle(articleId)
      return stocksDeLArticle
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Réinitialiser le store
   */
  function resetStore() {
    stocks.value = []
    stock.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    stocks,
    stock,
    loading,
    error,
    
    // Getters
    allStocks,
    currentStock,
    isLoading,
    hasError,
    stocksActifs,
    stocksInactifs,
    stocksEnAlerte,
    stocksEnRupture,
    stocksSuffisants,
    totalStocks,
    totalValeurStock,
    totalValeurVente,
    stocksParSite,
    stocksParArticle,
    
    // Actions
    fetchStocks,
    fetchStock,
    createStock,
    updateStock,
    deleteStock,
    updateStockQuantity,
    searchStocks,
    fetchStocksEnAlerte,
    fetchStocksBySite,
    fetchStocksByArticle,
    resetStore,
    setStocks,
    setStock,
    setLoading,
    setError,
    clearError
  }
})
