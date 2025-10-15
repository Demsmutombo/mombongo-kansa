import axios from './axios'

const stocksApi = {
  /**
   * Récupérer tous les stocks
   * @returns {Promise} Liste des stocks
   */
  async getStocks() {
    try {
      console.log('🔄 Appel API: GET /Stocks')
      const response = await axios.get('/Stocks')
      console.log('✅ Stocks récupérés:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération stocks:', error)
      throw error
    }
  },

  /**
   * Récupérer un stock par ID
   * @param {number} id - ID du stock
   * @returns {Promise} Stock
   */
  async getStock(id) {
    try {
      console.log('🔄 Appel API: GET /Stocks/' + id)
      const response = await axios.get(`/Stocks/${id}`)
      console.log('✅ Stock récupéré:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération stock:', error)
      throw error
    }
  },

  /**
   * Créer un nouveau stock
   * @param {Object} stockData - Données du stock
   * @returns {Promise} Stock créé
   */
  async createStock(stockData) {
    try {
      console.log('🔄 Appel API: POST /Stocks')
      console.log('📤 Données reçues:', stockData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        dateCreation: new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: stockData.statut !== undefined ? stockData.statut : true,
        idStock: 0, // Sera généré par le backend
        idArticle: parseInt(stockData.idArticle) || 0,
        idSite: parseInt(stockData.idSite) || 0,
        quantiteStock: parseFloat(stockData.quantiteStock) || 0,
        prixAchat: parseFloat(stockData.prixAchat) || 0,
        prixVentHT: parseFloat(stockData.prixVentHT) || 0,
        seuilAlerte: parseFloat(stockData.seuilAlerte) || 0
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Stocks', dataToSend)
      console.log('✅ Stock créé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création stock:', error)
      throw error
    }
  },

  /**
   * Modifier un stock existant
   * @param {number} id - ID du stock
   * @param {Object} stockData - Nouvelles données
   * @returns {Promise} Stock modifié
   */
  async updateStock(id, stockData) {
    try {
      console.log('🔄 Appel API: PUT /Stocks/' + id)
      console.log('📤 Données reçues:', stockData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        dateCreation: stockData.dateCreation || new Date().toISOString(),
        dateLastModification: new Date().toISOString(),
        statut: stockData.statut !== undefined ? stockData.statut : true,
        idStock: parseInt(id),
        idArticle: parseInt(stockData.idArticle) || 0,
        idSite: parseInt(stockData.idSite) || 0,
        quantiteStock: parseFloat(stockData.quantiteStock) || 0,
        prixAchat: parseFloat(stockData.prixAchat) || 0,
        prixVentHT: parseFloat(stockData.prixVentHT) || 0,
        seuilAlerte: parseFloat(stockData.seuilAlerte) || 0
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.put(`/Stocks/${id}`, dataToSend)
      console.log('✅ Stock modifié:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur modification stock:', error)
      throw error
    }
  },

  /**
   * Supprimer un stock
   * @param {number} id - ID du stock
   * @returns {Promise} Confirmation de suppression
   */
  async deleteStock(id) {
    try {
      console.log('🔄 Appel API: DELETE /Stocks/' + id)
      const response = await axios.delete(`/Stocks/${id}`)
      console.log('✅ Stock supprimé:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur suppression stock:', error)
      throw error
    }
  },

  /**
   * Rechercher des stocks
   * @param {Object} searchParams - Paramètres de recherche
   * @returns {Promise} Résultats de recherche
   */
  async searchStocks(searchParams) {
    try {
      console.log('🔄 Appel API: GET /Stocks/search')
      console.log('📤 Paramètres de recherche:', searchParams)
      
      const response = await axios.get('/Stocks/search', {
        params: searchParams
      })
      
      console.log('✅ Résultats de recherche:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur recherche stocks:', error)
      throw error
    }
  },

  /**
   * Mettre à jour la quantité de stock
   * @param {number} id - ID du stock
   * @param {number} nouvelleQuantite - Nouvelle quantité
   * @param {string} operation - 'ajout' ou 'retrait'
   * @returns {Promise} Stock mis à jour
   */
  async updateStockQuantity(id, nouvelleQuantite, operation = 'ajout') {
    try {
      console.log('🔄 Appel API: PUT /Stocks/' + id + ' (quantité: ' + nouvelleQuantite + ', opération: ' + operation + ')')
      
      // Récupérer d'abord le stock actuel
      const currentStock = await this.getStock(id)
      const currentData = currentStock.data
      
      // Calculer la nouvelle quantité
      let quantiteFinale
      if (operation === 'ajout') {
        quantiteFinale = parseFloat(currentData.quantiteStock) + parseFloat(nouvelleQuantite)
      } else if (operation === 'retrait') {
        quantiteFinale = parseFloat(currentData.quantiteStock) - parseFloat(nouvelleQuantite)
      } else {
        quantiteFinale = parseFloat(nouvelleQuantite)
      }
      
      // S'assurer que la quantité n'est pas négative
      if (quantiteFinale < 0) {
        throw new Error('La quantité de stock ne peut pas être négative')
      }
      
      // Mettre à jour la quantité
      const updatedData = {
        ...currentData,
        quantiteStock: quantiteFinale,
        dateLastModification: new Date().toISOString()
      }
      
      return await this.updateStock(id, updatedData)
    } catch (error) {
      console.error('❌ Erreur mise à jour quantité stock:', error)
      throw error
    }
  },

  /**
   * Vérifier les stocks en alerte (quantité <= seuil)
   * @returns {Promise} Liste des stocks en alerte
   */
  async getStocksEnAlerte() {
    try {
      console.log('🔄 Appel API: GET /Stocks (vérification alertes)')
      const response = await this.getStocks()
      
      if (Array.isArray(response.data)) {
        const stocksEnAlerte = response.data.filter(stock => {
          const quantite = parseFloat(stock.quantiteStock || 0)
          const seuil = parseFloat(stock.seuilAlerte || 0)
          return quantite <= seuil && stock.statut === true
        })
        
        console.log('⚠️ Stocks en alerte trouvés:', stocksEnAlerte.length)
        return stocksEnAlerte
      }
      
      return []
    } catch (error) {
      console.error('❌ Erreur vérification alertes stocks:', error)
      throw error
    }
  },

  /**
   * Obtenir les stocks par site
   * @param {number} siteId - ID du site
   * @returns {Promise} Stocks du site
   */
  async getStocksBySite(siteId) {
    try {
      console.log('🔄 Appel API: GET /Stocks (site: ' + siteId + ')')
      const response = await this.getStocks()
      
      if (Array.isArray(response.data)) {
        const stocksDuSite = response.data.filter(stock => 
          parseInt(stock.idSite) === parseInt(siteId)
        )
        
        console.log('🏢 Stocks du site ' + siteId + ':', stocksDuSite.length)
        return stocksDuSite
      }
      
      return []
    } catch (error) {
      console.error('❌ Erreur récupération stocks par site:', error)
      throw error
    }
  },

  /**
   * Obtenir les stocks par article
   * @param {number} articleId - ID de l'article
   * @returns {Promise} Stocks de l'article
   */
  async getStocksByArticle(articleId) {
    try {
      console.log('🔄 Appel API: GET /Stocks (article: ' + articleId + ')')
      const response = await this.getStocks()
      
      if (Array.isArray(response.data)) {
        const stocksDeLArticle = response.data.filter(stock => 
          parseInt(stock.idArticle) === parseInt(articleId)
        )
        
        console.log('📦 Stocks de l\'article ' + articleId + ':', stocksDeLArticle.length)
        return stocksDeLArticle
      }
      
      return []
    } catch (error) {
      console.error('❌ Erreur récupération stocks par article:', error)
      throw error
    }
  }
}

export default stocksApi
