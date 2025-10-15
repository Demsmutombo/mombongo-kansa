/**
 * Utilitaire pour forcer la déconnexion et nettoyer le localStorage
 * Utilisé pour les tests et le redémarrage forcé en mode login
 */

export function forceLogout() {
  // Supprimer toutes les données d'authentification du localStorage
  localStorage.removeItem('mombongo_auth_token')
  localStorage.removeItem('mombongo_user_data')
  localStorage.removeItem('mombongo_societe_data')
  localStorage.removeItem('token') // Au cas où
  
  // Nettoyer tout le localStorage Mombongo
  Object.keys(localStorage).forEach(key => {
    if (key.startsWith('mombongo_')) {
      localStorage.removeItem(key)
    }
  })
  
  console.log('🔓 Déconnexion forcée - localStorage nettoyé')
  
  // Recharger la page pour revenir à l'état initial
  window.location.href = '/login'
}

export function clearAllData() {
  // Confirmation avant de tout supprimer
  if (confirm('⚠️ Voulez-vous vraiment supprimer toutes les données locales et redémarrer ?')) {
    forceLogout()
  }
}

export default {
  forceLogout,
  clearAllData
}

