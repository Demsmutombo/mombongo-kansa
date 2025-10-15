/**
 * Configuration centrale de l'API
 * 
 * Ce fichier contient la configuration de base pour toutes les requêtes API.
 * Modifiez BASE_URL ici pour mettre à jour l'URL de l'API dans toute l'application.
 */

// URL de base de l'API
// En production, utilisez l'URL du serveur distant
// En développement, utilisez le proxy Vite (voir vite.config.js)
export const API_CONFIG = {
  // URL de base - Modifiez cette valeur pour changer l'URL de l'API partout
  BASE_URL: import.meta.env.VITE_API_URL || 'https://mombongo.asdc-rdc.org/api',
  
  // Timeout des requêtes (en millisecondes)
  TIMEOUT: 60000,
  
  // En-têtes par défaut
  DEFAULT_HEADERS: {
    'Content-Type': 'application/json',
    'Accept': 'application/json'
  },
  
  // Configuration des credentials
  WITH_CREDENTIALS: false
}

// Exporter l'URL de base pour un accès facile
export const BASE_URL = API_CONFIG.BASE_URL

// Fonction utilitaire pour construire une URL complète
export function buildApiUrl(endpoint) {
  // Si l'endpoint commence par '/', on le retire pour éviter les doubles slashes
  const cleanEndpoint = endpoint.startsWith('/') ? endpoint.slice(1) : endpoint
  
  // Si on utilise le proxy Vite (en dev), retourner juste l'endpoint
  if (import.meta.env.DEV && !import.meta.env.VITE_API_URL) {
    return `/api/${cleanEndpoint}`
  }
  
  // Sinon, construire l'URL complète
  return `${API_CONFIG.BASE_URL}/${cleanEndpoint}`
}

export default API_CONFIG

