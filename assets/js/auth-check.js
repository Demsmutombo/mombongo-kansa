/**
 * Script de vérification d'authentification pour Mombongo
 * Redirige vers la page de connexion si l'utilisateur n'est pas authentifié
 */

// Import de la configuration API
import { AuthService } from '../api/index.js';

/**
 * Vérifie si l'utilisateur est authentifié
 * @returns {boolean}
 */
function isAuthenticated() {
    return AuthService.isAuthenticated();
}

/**
 * Efface les données d'authentification
 */
function clearAuthData() {
    AuthService.logout();
}

/**
 * Redirige vers la page de connexion
 */
function redirectToLogin() {
    console.log('🔄 Redirection vers la page de connexion pour renforcer la sécurité...');
    console.log('📍 URL de redirection: sign-in.html');
    window.location.href = 'sign-in.html';
}

/**
 * Vérifie l'authentification et redirige si nécessaire
 */
function checkAuthentication() {
    console.log('🔒 Vérification de sécurité Mombongo...');
    
    if (!isAuthenticated()) {
        console.log('❌ Utilisateur non authentifié');
        redirectToLogin();
        return false;
    }
    
    console.log('✅ Authentification validée');
    return true;
}

/**
 * Vérifie l'authentification avec l'API
 * @returns {Promise<boolean>}
 */
async function verifyWithAPI() {
    return await AuthService.verifyToken();
}

/**
 * Fonction de déconnexion
 */
async function logout() {
    await AuthService.logout();
    redirectToLogin();
}

/**
 * Initialise la vérification d'authentification au chargement de la page
 */
document.addEventListener('DOMContentLoaded', async function() {
    console.log('🔒 Vérification de sécurité Mombongo...');
    
    // Vérification immédiate
    if (!checkAuthentication()) {
        return;
    }
    
    // Vérification périodique avec l'API (optionnel)
    setInterval(async () => {
        const isValid = await verifyWithAPI();
        if (!isValid) {
            console.warn('Session expirée - Redirection vers la connexion');
            redirectToLogin();
        }
    }, 300000); // Vérification toutes les 5 minutes
    
    // Ajouter un bouton de déconnexion si nécessaire
    addLogoutButton();
});

/**
 * Ajoute un bouton de déconnexion dans la navbar
 */
function addLogoutButton() {
    // Chercher la navbar
    const navbar = document.querySelector('.navbar-nav');
    if (!navbar) return;
    
    // Vérifier si le bouton de déconnexion existe déjà
    if (document.getElementById('logout-btn')) return;
    
    // Créer le bouton de déconnexion
    const logoutBtn = document.createElement('li');
    logoutBtn.className = 'nav-item';
    logoutBtn.id = 'logout-btn';
    logoutBtn.innerHTML = `
        <a class="nav-link text-danger" href="javascript:void(0)" onclick="logout()">
            <i class="fas fa-sign-out-alt me-1"></i>
            Déconnexion
        </a>
    `;
    
    // Ajouter le bouton à la fin de la navbar
    navbar.appendChild(logoutBtn);
    
    console.log('✅ Bouton de déconnexion ajouté');
}

/**
 * Affiche les informations de l'utilisateur connecté
 */
function displayUserInfo() {
    const userData = AuthService.getUserData();
    if (!userData) return;
    
    // Chercher un élément pour afficher les infos utilisateur
    const userInfoElement = document.getElementById('user-info');
    if (userInfoElement) {
        userInfoElement.innerHTML = `
            <div class="d-flex align-items-center">
                <div class="avatar avatar-sm me-2">
                    <div class="avatar-initial bg-gradient-primary rounded-circle">
                        ${userData.name ? userData.name.charAt(0).toUpperCase() : 'U'}
                    </div>
                </div>
                <div>
                    <h6 class="mb-0">${userData.name || userData.email || 'Utilisateur'}</h6>
                    <small class="text-muted">${userData.role || 'Utilisateur'}</small>
                </div>
            </div>
        `;
    }
}

// Exposer les fonctions globalement
window.logout = logout;
window.clearAuthData = clearAuthData;
window.isAuthenticated = isAuthenticated;

