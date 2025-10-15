/**
 * Utilitaires pour récupérer l'ID de la société courante
 */

/**
 * Récupère l'ID de la société à partir de plusieurs sources
 * Priorité : URL > Store Société > User
 * 
 * @param {Object} route - Route Vue Router
 * @param {Object} societeStore - Store Pinia société
 * @param {Object} authStore - Store Pinia auth
 * @returns {string|number|null} ID de la société ou null
 */
export function getSocieteId(route, societeStore, authStore) {
  // 1. Depuis l'URL (paramètre de route)
  const urlId = route?.params?.id
  if (urlId && urlId !== 'undefined' && urlId !== 'null') {
    console.log('✅ Société ID depuis URL:', urlId)
    return urlId
  }
  
  // 2. Depuis le store société (quand SuperAdmin accède via bouton)
  const storeId = societeStore?.societe?.id || societeStore?.societe?.idSociete
  if (storeId && storeId !== 'undefined' && storeId !== 'null') {
    console.log('✅ Société ID depuis store:', storeId)
    return storeId
  }
  
  // 3. Depuis l'utilisateur connecté (admin/employé normal)
  const userId = authStore?.user?.idSite
  if (userId && userId !== 'undefined' && userId !== 'null') {
    console.log('✅ Société ID depuis user:', userId)
    return userId
  }
  
  console.error('❌ Aucune société ID trouvée !')
  return null
}

/**
 * Récupère l'ID utilisateur pour les créations
 * 
 * @param {Object} authStore - Store Pinia auth
 * @returns {string|number|null} ID de l'utilisateur
 */
export function getUserId(authStore) {
  return authStore?.user?.idUtilisateur || authStore?.user?.id || null
}

/**
 * Vérifie si l'utilisateur est SuperAdmin
 * 
 * @param {Object} authStore - Store Pinia auth
 * @returns {boolean}
 */
export function isSuperAdmin(authStore) {
  return authStore?.user?.role === 'superadmin'
}

