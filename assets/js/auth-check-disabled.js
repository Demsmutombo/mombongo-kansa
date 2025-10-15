/**
 * Script de vérification d'authentification DÉSACTIVÉ
 * Pour le développement et les tests de design
 */

console.log('⚠️ MODE DÉVELOPPEMENT - Authentification désactivée');

// Fonction de déconnexion simulée
function logout() {
    console.log('Déconnexion simulée');
    localStorage.clear();
    window.location.href = 'sign-in.html';
}

// Ajouter un bouton de déconnexion si nécessaire
function addLogoutButton() {
    const navbar = document.querySelector('.navbar-nav');
    if (!navbar || document.getElementById('logout-btn')) return;
    
    const logoutBtn = document.createElement('li');
    logoutBtn.className = 'nav-item';
    logoutBtn.id = 'logout-btn';
    logoutBtn.innerHTML = `
        <a class="nav-link text-danger" href="javascript:void(0)" onclick="logout()">
            <i class="fas fa-sign-out-alt me-1"></i>
            Déconnexion
        </a>
    `;
    
    navbar.appendChild(logoutBtn);
    console.log('✅ Bouton de déconnexion ajouté (mode dev)');
}

// Initialisation sans vérification d'authentification
document.addEventListener('DOMContentLoaded', function() {
    console.log('🚀 Mode développement - Accès libre aux pages');
    addLogoutButton();
});

// Exposer les fonctions globalement
window.logout = logout;


