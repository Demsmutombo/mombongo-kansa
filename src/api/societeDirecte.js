// API Sociétés - Appel Direct avec Fetch (contourne Axios et le proxy)

const API_BASE = 'https://mombongo.asdc-rdc.org'

const societeDirecteApi = {
  // Récupérer toutes les sociétés avec fetch natif
  async getAllSocietes() {
    try {
      console.log('🔄 Appel DIRECT: GET', API_BASE + '/api/Societes')
      
      const response = await fetch(API_BASE + '/api/Societes', {
        method: 'GET',
        headers: {
          'Accept': 'application/json',
          'Content-Type': 'application/json'
        },
        mode: 'cors',
        cache: 'no-cache'
      })

      console.log('📡 Status:', response.status, response.statusText)
      
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}: ${response.statusText}`)
      }

      const data = await response.json()
      console.log('✅ Données reçues:', data)
      console.log('📊 Nombre:', data?.length || 0)
      
      return { data }
    } catch (error) {
      console.error('❌ Erreur fetch direct:', error)
      throw error
    }
  }
}

export default societeDirecteApi

