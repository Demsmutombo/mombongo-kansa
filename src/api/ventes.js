import axios from './axios'

const ventesApi = {
  /**
   * Enregistrer une vente (méthode standard)
   * @param {Object} venteData - Données de la vente
   * @returns {Promise} Vente enregistrée
   */
  async enregistrerVente(venteData) {
    try {
      console.log('🔄 Appel API: POST /Vente/enregistrer')
      console.log('📤 Données reçues:', venteData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        // Informations client
        nom: venteData.nom || '',
        prenom: venteData.prenom || '',
        genre: venteData.genre || '',
        email: venteData.email || '',
        telephone: venteData.telephone || '',
        dateNaissance: venteData.dateNaissance || new Date().toISOString(),
        idSite: parseInt(venteData.idSite) || 0,
        pieceIdentite: venteData.pieceIdentite || '',
        
        // Adresse
        province: venteData.province || '',
        ville: venteData.ville || '',
        commune: venteData.commune || '',
        quartier: venteData.quartier || '',
        avenue: venteData.avenue || '',
        numero: venteData.numero || '',
        
        // Informations commande
        idUtilisateur: parseInt(venteData.idUtilisateur) || 0,
        dateCommande: venteData.dateCommande || new Date().toISOString(),
        statutCommande: venteData.statutCommande || 'En attente',
        
        // Informations paiement
        datePaiement: venteData.datePaiement || new Date().toISOString(),
        modePaiement: venteData.modePaiement || 'Espèces',
        montant: parseFloat(venteData.montant) || 0,
        referencePaiement: venteData.referencePaiement || '',
        statutPaiement: venteData.statutPaiement || 'En attente',
        libellePaiement: venteData.libellePaiement || '',
        
        // Catalogue
        catalogueId: parseInt(venteData.catalogueId) || 0,
        
        // Lignes de commande
        lignesCommandes: (venteData.lignesCommandes || []).map(ligne => ({
          idStock: parseInt(ligne.idStock) || 0,
          quantite: parseFloat(ligne.quantite) || 0,
          prixUnitaire: parseFloat(ligne.prixUnitaire) || 0,
          tva: parseFloat(ligne.tva) || 0,
          remise: parseFloat(ligne.remise) || 0
        }))
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Vente/enregistrer', dataToSend)
      console.log('✅ Vente enregistrée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur enregistrement vente:', error)
      throw error
    }
  },

  /**
   * Enregistrer une vente (méthode alternative)
   * @param {Object} venteData - Données de la vente
   * @returns {Promise} Vente enregistrée
   */
  async enregistrerVenteAlternative(venteData) {
    try {
      console.log('🔄 Appel API: POST /Vente/enregistrer-alternative')
      console.log('📤 Données reçues:', venteData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        // Informations client
        nom: venteData.nom || '',
        prenom: venteData.prenom || '',
        genre: venteData.genre || '',
        email: venteData.email || '',
        telephone: venteData.telephone || '',
        dateNaissance: venteData.dateNaissance || new Date().toISOString(),
        idSite: parseInt(venteData.idSite) || 0,
        pieceIdentite: venteData.pieceIdentite || '',
        
        // Adresse
        province: venteData.province || '',
        ville: venteData.ville || '',
        commune: venteData.commune || '',
        quartier: venteData.quartier || '',
        avenue: venteData.avenue || '',
        numero: venteData.numero || '',
        
        // Informations commande
        idUtilisateur: parseInt(venteData.idUtilisateur) || 0,
        dateCommande: venteData.dateCommande || new Date().toISOString(),
        statutCommande: venteData.statutCommande || 'En attente',
        
        // Informations paiement
        datePaiement: venteData.datePaiement || new Date().toISOString(),
        modePaiement: venteData.modePaiement || 'Espèces',
        montant: parseFloat(venteData.montant) || 0,
        referencePaiement: venteData.referencePaiement || '',
        statutPaiement: venteData.statutPaiement || 'En attente',
        libellePaiement: venteData.libellePaiement || '',
        
        // Catalogue
        catalogueId: parseInt(venteData.catalogueId) || 0,
        
        // Lignes de commande
        lignesCommandes: (venteData.lignesCommandes || []).map(ligne => ({
          idStock: parseInt(ligne.idStock) || 0,
          quantite: parseFloat(ligne.quantite) || 0,
          prixUnitaire: parseFloat(ligne.prixUnitaire) || 0,
          tva: parseFloat(ligne.tva) || 0,
          remise: parseFloat(ligne.remise) || 0
        }))
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Vente/enregistrer-alternative', dataToSend)
      console.log('✅ Vente enregistrée (alternative):', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur enregistrement vente alternative:', error)
      throw error
    }
  },

  /**
   * Valider une vente
   * @param {Object} venteData - Données de la vente à valider
   * @returns {Promise} Vente validée
   */
  async validerVente(venteData) {
    try {
      console.log('🔄 Appel API: POST /Vente/valider')
      console.log('📤 Données reçues:', venteData)
      
      // Préparer les données avec les champs requis
      const dataToSend = {
        // Informations client
        nom: venteData.nom || '',
        prenom: venteData.prenom || '',
        genre: venteData.genre || '',
        email: venteData.email || '',
        telephone: venteData.telephone || '',
        dateNaissance: venteData.dateNaissance || new Date().toISOString(),
        idSite: parseInt(venteData.idSite) || 0,
        pieceIdentite: venteData.pieceIdentite || '',
        
        // Adresse
        province: venteData.province || '',
        ville: venteData.ville || '',
        commune: venteData.commune || '',
        quartier: venteData.quartier || '',
        avenue: venteData.avenue || '',
        numero: venteData.numero || '',
        
        // Informations commande
        idUtilisateur: parseInt(venteData.idUtilisateur) || 0,
        dateCommande: venteData.dateCommande || new Date().toISOString(),
        statutCommande: venteData.statutCommande || 'Validée',
        
        // Informations paiement
        datePaiement: venteData.datePaiement || new Date().toISOString(),
        modePaiement: venteData.modePaiement || 'Espèces',
        montant: parseFloat(venteData.montant) || 0,
        referencePaiement: venteData.referencePaiement || '',
        statutPaiement: venteData.statutPaiement || 'Payé',
        libellePaiement: venteData.libellePaiement || '',
        
        // Catalogue
        catalogueId: parseInt(venteData.catalogueId) || 0,
        
        // Lignes de commande
        lignesCommandes: (venteData.lignesCommandes || []).map(ligne => ({
          idStock: parseInt(ligne.idStock) || 0,
          quantite: parseFloat(ligne.quantite) || 0,
          prixUnitaire: parseFloat(ligne.prixUnitaire) || 0,
          tva: parseFloat(ligne.tva) || 0,
          remise: parseFloat(ligne.remise) || 0
        }))
      }
      
      console.log('📤 Données envoyées à l\'API:', dataToSend)
      console.log('📤 JSON envoyé:', JSON.stringify(dataToSend, null, 2))
      
      const response = await axios.post('/Vente/valider', dataToSend)
      console.log('✅ Vente validée:', response.data)
      return response
    } catch (error) {
      console.error('❌ Erreur validation vente:', error)
      throw error
    }
  },

  /**
   * Calculer le total d'une vente
   * @param {Array} lignesCommandes - Lignes de commande
   * @returns {Object} Détails du calcul
   */
  calculerTotal(lignesCommandes) {
    let sousTotal = 0
    let totalTVA = 0
    let totalRemise = 0
    
    lignesCommandes.forEach(ligne => {
      const quantite = parseFloat(ligne.quantite) || 0
      const prixUnitaire = parseFloat(ligne.prixUnitaire) || 0
      const tva = parseFloat(ligne.tva) || 0
      const remise = parseFloat(ligne.remise) || 0
      
      const montantLigne = quantite * prixUnitaire
      const montantTVA = montantLigne * (tva / 100)
      const montantRemise = montantLigne * (remise / 100)
      
      sousTotal += montantLigne
      totalTVA += montantTVA
      totalRemise += montantRemise
    })
    
    const total = sousTotal + totalTVA - totalRemise
    
    return {
      sousTotal,
      totalTVA,
      totalRemise,
      total
    }
  },

  /**
   * Valider les données de vente
   * @param {Object} venteData - Données de la vente
   * @returns {Object} Résultat de la validation
   */
  validerDonneesVente(venteData) {
    const erreurs = []
    
    // Validation client
    if (!venteData.nom || venteData.nom.trim() === '') {
      erreurs.push('Le nom du client est requis')
    }
    if (!venteData.telephone || venteData.telephone.trim() === '') {
      erreurs.push('Le téléphone du client est requis')
    }
    
    // Validation lignes de commande
    if (!venteData.lignesCommandes || venteData.lignesCommandes.length === 0) {
      erreurs.push('Au moins une ligne de commande est requise')
    } else {
      venteData.lignesCommandes.forEach((ligne, index) => {
        if (!ligne.idStock || ligne.idStock <= 0) {
          erreurs.push(`Ligne ${index + 1}: ID stock invalide`)
        }
        if (!ligne.quantite || ligne.quantite <= 0) {
          erreurs.push(`Ligne ${index + 1}: Quantité invalide`)
        }
        if (!ligne.prixUnitaire || ligne.prixUnitaire <= 0) {
          erreurs.push(`Ligne ${index + 1}: Prix unitaire invalide`)
        }
      })
    }
    
    // Validation paiement
    if (!venteData.modePaiement || venteData.modePaiement.trim() === '') {
      erreurs.push('Le mode de paiement est requis')
    }
    
    return {
      valide: erreurs.length === 0,
      erreurs
    }
  }
}

export default ventesApi
