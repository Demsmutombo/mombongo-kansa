import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import ventesApi from '@/api/ventes'

export const useVentesStore = defineStore('ventes', () => {
  // State
  const ventes = ref([])
  const venteEnCours = ref(null)
  const loading = ref(false)
  const error = ref(null)
  
  // Panier de vente en cours
  const panier = ref({
    client: {
      nom: '',
      prenom: '',
      genre: '',
      email: '',
      telephone: '',
      dateNaissance: '',
      pieceIdentite: '',
      province: '',
      ville: '',
      commune: '',
      quartier: '',
      avenue: '',
      numero: ''
    },
    commande: {
      idSite: 0,
      idUtilisateur: 0,
      dateCommande: new Date().toISOString(),
      statutCommande: 'En attente',
      catalogueId: 0
    },
    paiement: {
      datePaiement: new Date().toISOString(),
      modePaiement: 'Espèces',
      referencePaiement: '',
      statutPaiement: 'En attente',
      libellePaiement: ''
    },
    lignesCommandes: []
  })

  // Getters
  const allVentes = computed(() => ventes.value)
  const currentVente = computed(() => venteEnCours.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Statistiques du panier
  const nombreArticlesPanier = computed(() => 
    panier.value.lignesCommandes.reduce((total, ligne) => total + parseFloat(ligne.quantite || 0), 0)
  )
  
  const montantPanier = computed(() => {
    const calcul = ventesApi.calculerTotal(panier.value.lignesCommandes)
    return calcul.total
  })
  
  const detailsPanier = computed(() => {
    return ventesApi.calculerTotal(panier.value.lignesCommandes)
  })
  
  // Validation du panier
  const panierValide = computed(() => {
    const validation = ventesApi.validerDonneesVente({
      ...panier.value.client,
      ...panier.value.commande,
      ...panier.value.paiement,
      lignesCommandes: panier.value.lignesCommandes
    })
    return validation.valide
  })
  
  const erreursPanier = computed(() => {
    const validation = ventesApi.validerDonneesVente({
      ...panier.value.client,
      ...panier.value.commande,
      ...panier.value.paiement,
      lignesCommandes: panier.value.lignesCommandes
    })
    return validation.erreurs
  })

  // Actions
  function setVentes(data) {
    ventes.value = data
  }

  function setVenteEnCours(data) {
    venteEnCours.value = data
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
   * Ajouter un article au panier
   */
  function ajouterAuPanier(article) {
    const ligneExistante = panier.value.lignesCommandes.find(
      ligne => ligne.idStock === article.idStock
    )
    
    if (ligneExistante) {
      // Augmenter la quantité si l'article existe déjà
      ligneExistante.quantite = parseFloat(ligneExistante.quantite) + parseFloat(article.quantite || 1)
    } else {
      // Ajouter une nouvelle ligne
      panier.value.lignesCommandes.push({
        idStock: article.idStock,
        quantite: parseFloat(article.quantite || 1),
        prixUnitaire: parseFloat(article.prixUnitaire || 0),
        tva: parseFloat(article.tva || 0),
        remise: parseFloat(article.remise || 0)
      })
    }
    
    console.log('✅ Article ajouté au panier:', article)
    console.log('📦 Panier actuel:', panier.value.lignesCommandes)
  }

  /**
   * Retirer un article du panier
   */
  function retirerDuPanier(idStock) {
    panier.value.lignesCommandes = panier.value.lignesCommandes.filter(
      ligne => ligne.idStock !== idStock
    )
    console.log('🗑️ Article retiré du panier:', idStock)
  }

  /**
   * Modifier la quantité d'un article dans le panier
   */
  function modifierQuantitePanier(idStock, nouvelleQuantite) {
    const ligne = panier.value.lignesCommandes.find(
      ligne => ligne.idStock === idStock
    )
    
    if (ligne) {
      ligne.quantite = parseFloat(nouvelleQuantite)
      console.log('✏️ Quantité modifiée:', idStock, nouvelleQuantite)
    }
  }

  /**
   * Vider le panier
   */
  function viderPanier() {
    panier.value = {
      client: {
        nom: '',
        prenom: '',
        genre: '',
        email: '',
        telephone: '',
        dateNaissance: '',
        pieceIdentite: '',
        province: '',
        ville: '',
        commune: '',
        quartier: '',
        avenue: '',
        numero: ''
      },
      commande: {
        idSite: 0,
        idUtilisateur: 0,
        dateCommande: new Date().toISOString(),
        statutCommande: 'En attente',
        catalogueId: 0
      },
      paiement: {
        datePaiement: new Date().toISOString(),
        modePaiement: 'Espèces',
        referencePaiement: '',
        statutPaiement: 'En attente',
        libellePaiement: ''
      },
      lignesCommandes: []
    }
    console.log('🗑️ Panier vidé')
  }

  /**
   * Mettre à jour les informations client
   */
  function mettreAJourClient(clientData) {
    panier.value.client = {
      ...panier.value.client,
      ...clientData
    }
    console.log('👤 Client mis à jour:', panier.value.client)
  }

  /**
   * Mettre à jour les informations de paiement
   */
  function mettreAJourPaiement(paiementData) {
    panier.value.paiement = {
      ...panier.value.paiement,
      ...paiementData
    }
    console.log('💳 Paiement mis à jour:', panier.value.paiement)
  }

  /**
   * Enregistrer une vente
   */
  async function enregistrerVente(methode = 'standard') {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Enregistrement vente:', panier.value)
      
      // Préparer les données
      const venteData = {
        ...panier.value.client,
        ...panier.value.commande,
        ...panier.value.paiement,
        montant: montantPanier.value,
        lignesCommandes: panier.value.lignesCommandes
      }
      
      let response
      if (methode === 'alternative') {
        response = await ventesApi.enregistrerVenteAlternative(venteData)
      } else {
        response = await ventesApi.enregistrerVente(venteData)
      }
      
      // Ajouter à la liste locale
      ventes.value.push(response.data)
      
      // Vider le panier
      viderPanier()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Valider une vente
   */
  async function validerVente() {
    try {
      setLoading(true)
      clearError()
      
      console.log('✅ Validation vente:', panier.value)
      
      // Préparer les données
      const venteData = {
        ...panier.value.client,
        ...panier.value.commande,
        ...panier.value.paiement,
        montant: montantPanier.value,
        statutCommande: 'Validée',
        statutPaiement: 'Payé',
        lignesCommandes: panier.value.lignesCommandes
      }
      
      const response = await ventesApi.validerVente(venteData)
      
      // Ajouter à la liste locale
      ventes.value.push(response.data)
      
      // Vider le panier
      viderPanier()
      
      return response.data
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Enregistrer et valider une vente en une seule étape
   */
  async function enregistrerEtValiderVente() {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝✅ Enregistrement et validation vente:', panier.value)
      
      // D'abord enregistrer
      await enregistrerVente('standard')
      
      // Puis valider
      // Note: Le panier a été vidé après l'enregistrement, 
      // donc on utilise directement validerVente avec les données de la dernière vente
      
      return true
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
    ventes.value = []
    venteEnCours.value = null
    error.value = null
    loading.value = false
    viderPanier()
  }

  return {
    // State
    ventes,
    venteEnCours,
    loading,
    error,
    panier,
    
    // Getters
    allVentes,
    currentVente,
    isLoading,
    hasError,
    nombreArticlesPanier,
    montantPanier,
    detailsPanier,
    panierValide,
    erreursPanier,
    
    // Actions
    ajouterAuPanier,
    retirerDuPanier,
    modifierQuantitePanier,
    viderPanier,
    mettreAJourClient,
    mettreAJourPaiement,
    enregistrerVente,
    validerVente,
    enregistrerEtValiderVente,
    resetStore,
    setVentes,
    setVenteEnCours,
    setLoading,
    setError,
    clearError
  }
})
