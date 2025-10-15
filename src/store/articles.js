import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import articlesApi from '@/api/articles'
import { useAuthStore } from '@/store/auth'

export const useArticlesStore = defineStore('articles', () => {
  // State
  const articles = ref([])
  const article = ref(null)
  const loading = ref(false)
  const error = ref(null)

  // Getters
  const allArticles = computed(() => articles.value)
  const currentArticle = computed(() => article.value)
  const isLoading = computed(() => loading.value)
  const hasError = computed(() => error.value !== null)
  
  // Articles actifs uniquement
  const activeArticles = computed(() => articles.value.filter(a => a.statut))
  
  // Articles périssables
  const perishableArticles = computed(() => articles.value.filter(a => a.perissable))
  
  // Articles avec stock
  const stockedArticles = computed(() => articles.value.filter(a => a.withStock))

  // Actions
  function setArticles(data) {
    articles.value = data
  }

  function setArticle(data) {
    article.value = data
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
   * Récupérer tous les articles d'une société
   */
  async function fetchArticlesBySociete(societeId) {
    try {
      setLoading(true)
      clearError()
      
      console.log('🏪 Récupération articles société:', societeId)
      
      const response = await articlesApi.getArticlesBySociete(societeId)
      let articlesData = response.data
      
      // Si c'est un objet unique, le convertir en tableau
      if (articlesData && !Array.isArray(articlesData)) {
        articlesData = [articlesData]
      }
      
      // Mapper les données si nécessaire
      if (Array.isArray(articlesData)) {
        articlesData = articlesData.map(art => ({
          id: art.idArticle,
          idArticle: art.idArticle,
          libelle: art.libelle,
          tva: parseFloat(art.tva || 0),
          codeBarreQR: art.codeBarreQR,
          idSociete: art.idSociete,
          perissable: art.perissable,
          remise: parseFloat(art.remise || 0),
          withStock: art.withStock,
          statut: art.statut,
          dateCreation: art.dateCreation,
          dateModification: art.dateLastModification
        }))
      }
      
      console.log('✅ Articles mappés:', articlesData.length)
      setArticles(articlesData || [])
      
      return articlesData
    } catch (err) {
      console.error('❌ Erreur fetchArticlesBySociete:', err)
      setError(err.message)
      setArticles([])
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Récupérer un article par ID
   */
  async function fetchArticle(id) {
    try {
      setLoading(true)
      clearError()
      
      const response = await articlesApi.getArticle(id)
      const articleData = {
        id: response.data.idArticle,
        idArticle: response.data.idArticle,
        libelle: response.data.libelle,
        tva: parseFloat(response.data.tva || 0),
        codeBarreQR: response.data.codeBarreQR,
        idSociete: response.data.idSociete,
        perissable: response.data.perissable,
        remise: parseFloat(response.data.remise || 0),
        withStock: response.data.withStock,
        statut: response.data.statut,
        dateCreation: response.data.dateCreation,
        dateModification: response.data.dateLastModification
      }
      
      setArticle(articleData)
      return articleData
    } catch (err) {
      setError(err.message)
      throw err
    } finally {
      setLoading(false)
    }
  }

  /**
   * Créer un nouvel article
   */
  async function createArticle(articleData) {
    try {
      setLoading(true)
      clearError()
      
      // Ajouter l'ID de la société depuis l'utilisateur connecté
      const authStore = useAuthStore()
      const dataToSend = {
        ...articleData,
        idSociete: articleData.idSociete || authStore.user?.idSite
      }
      
      console.log('📝 Création article:', dataToSend)
      
      const response = await articlesApi.createArticle(dataToSend)
      
      // Recharger la liste des articles
      if (dataToSend.idSociete) {
        await fetchArticlesBySociete(dataToSend.idSociete)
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
   * Modifier un article
   */
  async function updateArticle(id, articleData) {
    try {
      setLoading(true)
      clearError()
      
      console.log('📝 Modification article:', id, articleData)
      
      const response = await articlesApi.updateArticle(id, articleData)
      
      // Mettre à jour la liste locale
      const index = articles.value.findIndex(a => a.id === id)
      if (index !== -1) {
        articles.value[index] = {
          ...articles.value[index],
          ...articleData,
          id: id,
          idArticle: id
        }
      }
      
      // Mettre à jour l'article courant si c'est le même
      if (article.value?.id === id) {
        setArticle({ ...article.value, ...articleData })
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
   * Supprimer un article
   */
  async function deleteArticle(id) {
    try {
      setLoading(true)
      clearError()
      
      await articlesApi.deleteArticle(id)
      
      // Retirer de la liste locale
      articles.value = articles.value.filter(a => a.id !== id)
      
      // Réinitialiser l'article courant si c'est celui-ci
      if (article.value?.id === id) {
        setArticle(null)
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
   * Activer/Désactiver un article
   */
  async function toggleArticleStatus(id, statut) {
    try {
      setLoading(true)
      clearError()
      
      await articlesApi.toggleArticleStatus(id, statut)
      
      // Mettre à jour localement
      const index = articles.value.findIndex(a => a.id === id)
      if (index !== -1) {
        articles.value[index].statut = statut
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
   * Réinitialiser le store
   */
  function resetStore() {
    articles.value = []
    article.value = null
    error.value = null
    loading.value = false
  }

  return {
    // State
    articles,
    article,
    loading,
    error,
    
    // Getters
    allArticles,
    currentArticle,
    isLoading,
    hasError,
    activeArticles,
    perishableArticles,
    stockedArticles,
    
    // Actions
    fetchArticlesBySociete,
    fetchArticle,
    createArticle,
    updateArticle,
    deleteArticle,
    toggleArticleStatus,
    resetStore,
    setArticles,
    setArticle,
    setLoading,
    setError,
    clearError
  }
})

