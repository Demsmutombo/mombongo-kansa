import axios from './axios'

const facturesApi = {
  /**
   * Récupérer toutes les factures
   * @returns {Promise} Liste des factures
   */
  async getFactures() {
    try {
      console.log('🔄 Appel API: GET /Factures')
      const response = await axios.get('/Factures')
      console.log('✅ Factures récupérées:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération factures:', error)
      throw error
    }
  },

  /**
   * Récupérer une facture par ID
   * @param {number} id - ID de la facture
   * @returns {Promise} Facture
   */
  async getFacture(id) {
    try {
      console.log('🔄 Appel API: GET /Factures/' + id)
      const response = await axios.get(`/Factures/${id}`)
      console.log('✅ Facture récupérée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération facture:', error)
      throw error
    }
  },

  /**
   * Récupérer les factures d'un client
   * @param {number} idClient - ID du client
   * @returns {Promise} Factures du client
   */
  async getFacturesByClient(idClient) {
    try {
      console.log('🔄 Appel API: GET /Factures/client/' + idClient)
      const response = await axios.get(`/Factures/client/${idClient}`)
      console.log('✅ Factures du client récupérées:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération factures client:', error)
      throw error
    }
  },

  /**
   * Récupérer les factures par période
   * @param {string} dateDebut - Date de début
   * @param {string} dateFin - Date de fin
   * @returns {Promise} Factures de la période
   */
  async getFacturesByPeriode(dateDebut, dateFin) {
    try {
      console.log('🔄 Appel API: GET /Factures/periode')
      const response = await axios.get('/Factures/periode', {
        params: { dateDebut, dateFin }
      })
      console.log('✅ Factures de la période récupérées:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur récupération factures période:', error)
      throw error
    }
  },

  /**
   * Créer une facture à partir d'une vente
   * @param {number} idVente - ID de la vente
   * @returns {Promise} Facture créée
   */
  async creerFactureDepuisVente(idVente) {
    try {
      console.log('🔄 Appel API: POST /Factures/depuis-vente/' + idVente)
      const response = await axios.post(`/Factures/depuis-vente/${idVente}`)
      console.log('✅ Facture créée depuis vente:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création facture depuis vente:', error)
      throw error
    }
  },

  /**
   * Créer une facture manuelle
   * @param {Object} factureData - Données de la facture
   * @returns {Promise} Facture créée
   */
  async createFacture(factureData) {
    try {
      console.log('🔄 Appel API: POST /Factures')
      console.log('📤 Données reçues:', factureData)
      
      const dataToSend = {
        numeroFacture: factureData.numeroFacture || '',
        dateFacture: factureData.dateFacture || new Date().toISOString(),
        idClient: factureData.idClient || 0,
        idVente: factureData.idVente || 0,
        montantHT: factureData.montantHT || 0,
        montantTVA: factureData.montantTVA || 0,
        montantTTC: factureData.montantTTC || 0,
        tauxTVA: factureData.tauxTVA || 16,
        statut: factureData.statut || 'emise',
        notes: factureData.notes || '',
        lignes: factureData.lignes || []
      }
      
      console.log('📤 Données envoyées:', dataToSend)
      const response = await axios.post('/Factures', dataToSend)
      console.log('✅ Facture créée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur création facture:', error)
      throw error
    }
  },

  /**
   * Mettre à jour une facture
   * @param {number} id - ID de la facture
   * @param {Object} factureData - Nouvelles données
   * @returns {Promise} Facture mise à jour
   */
  async updateFacture(id, factureData) {
    try {
      console.log('🔄 Appel API: PUT /Factures/' + id)
      const response = await axios.put(`/Factures/${id}`, factureData)
      console.log('✅ Facture mise à jour:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur mise à jour facture:', error)
      throw error
    }
  },

  /**
   * Annuler une facture
   * @param {number} id - ID de la facture
   * @returns {Promise} Facture annulée
   */
  async annulerFacture(id) {
    try {
      console.log('🔄 Appel API: PUT /Factures/' + id + '/annuler')
      const response = await axios.put(`/Factures/${id}/annuler`)
      console.log('✅ Facture annulée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur annulation facture:', error)
      throw error
    }
  },

  /**
   * Marquer une facture comme payée
   * @param {number} id - ID de la facture
   * @returns {Promise} Facture marquée payée
   */
  async marquerPayee(id) {
    try {
      console.log('🔄 Appel API: PUT /Factures/' + id + '/payer')
      const response = await axios.put(`/Factures/${id}/payer`)
      console.log('✅ Facture marquée payée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur marquage facture payée:', error)
      throw error
    }
  },

  /**
   * Générer le numéro de facture
   * @param {string} prefix - Préfixe (ex: 'FAC')
   * @param {number} count - Nombre de factures existantes
   * @returns {string} Numéro de facture
   */
  genererNumeroFacture(prefix = 'FAC', count = 0) {
    const date = new Date()
    const annee = date.getFullYear()
    const mois = String(date.getMonth() + 1).padStart(2, '0')
    const numero = String(count + 1).padStart(4, '0')
    
    return `${prefix}-${annee}${mois}-${numero}`
  },

  /**
   * Calculer le montant TTC
   * @param {number} montantHT - Montant HT
   * @param {number} tauxTVA - Taux TVA (%)
   * @returns {Object} Montants calculés
   */
  calculerMontants(montantHT, tauxTVA = 16) {
    const montantTVA = montantHT * (tauxTVA / 100)
    const montantTTC = montantHT + montantTVA
    
    return {
      montantHT: parseFloat(montantHT.toFixed(2)),
      montantTVA: parseFloat(montantTVA.toFixed(2)),
      montantTTC: parseFloat(montantTTC.toFixed(2)),
      tauxTVA
    }
  }
}

export default facturesApi

