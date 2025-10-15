// ========================================
// SYSTÈME D'AUTHENTIFICATION MOMBONGO
// ========================================

// Vérifier si l'utilisateur est connecté
function isAuthenticated() {
  const token = localStorage.getItem('mombongo_auth_token');
  const userData = localStorage.getItem('mombongo_user_data');
  return !!(token && userData);
}

// Obtenir les données de l'utilisateur connecté
function getCurrentUser() {
  const userData = localStorage.getItem('mombongo_user_data');
  if (userData) {
    try {
      return JSON.parse(userData);
    } catch (e) {
      return null;
    }
  }
  return null;
}

// Déconnexion
function logout() {
  localStorage.removeItem('mombongo_auth_token');
  localStorage.removeItem('mombongo_user_data');
  localStorage.removeItem('mombongo_remember_me');
  window.location.href = 'sign-in.html';
}

// Protéger une page (rediriger vers login si non connecté)
function requireAuth() {
  if (!isAuthenticated()) {
    console.warn('⚠️ Accès non autorisé - Redirection vers la page de connexion');
    window.location.href = 'sign-in.html';
    return false;
  }
  return true;
}

// Afficher le nom de l'utilisateur dans l'interface
function displayUserName(elementId = 'user-name-display') {
  const user = getCurrentUser();
  const element = document.getElementById(elementId);
  if (element && user) {
    element.textContent = user.nom || user.email || 'Utilisateur';
  }
}

// Vérifier la session au chargement de chaque page
document.addEventListener('DOMContentLoaded', function() {
  // Si on est sur la page de connexion, pas besoin de vérifier
  if (window.location.pathname.includes('sign-in.html') || 
      window.location.pathname.includes('sign-up.html')) {
    return;
  }
  
  // Sinon, vérifier l'authentification
  requireAuth();
  
  // Afficher le nom de l'utilisateur si connecté
  const user = getCurrentUser();
  if (user) {
    console.log('✅ Utilisateur connecté:', user.nom || user.email);
  }
});

// Export des fonctions pour utilisation globale
window.MombongoAuth = {
  isAuthenticated,
  getCurrentUser,
  logout,
  requireAuth,
  displayUserName
};

