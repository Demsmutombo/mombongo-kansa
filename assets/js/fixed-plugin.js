/**
 * Script pour le Configurateur d'Affichage (Fixed Plugin)
 * Permet de personnaliser l'apparence du tableau de bord
 */

// Variables globales
let isFixedPluginOpen = false;

// Initialisation du configurateur
document.addEventListener('DOMContentLoaded', function() {
    initializeFixedPlugin();
});

/**
 * Initialise le configurateur d'affichage
 */
function initializeFixedPlugin() {
    const fixedPlugin = document.querySelector('.fixed-plugin');
    const fixedPluginButton = document.querySelector('.fixed-plugin-button');
    const fixedPluginCloseButton = document.querySelector('.fixed-plugin-close-button');
    
    if (!fixedPlugin) {
        console.warn('Configurateur d\'affichage non trouvé dans le HTML');
        return;
    }
    
    if (!fixedPluginButton) {
        console.warn('Bouton du configurateur non trouvé');
        return;
    }
    
    // Événement pour ouvrir/fermer le configurateur
    fixedPluginButton.addEventListener('click', function(e) {
        e.preventDefault();
        e.stopPropagation();
        console.log('🖱️ Clic sur le bouton de configuration');
        
        // Petit délai pour éviter les conflits avec les événements document
        setTimeout(function() {
            toggleFixedPlugin();
        }, 10);
    });
    
    // Rendre le bouton visible et cliquable
    fixedPluginButton.style.cursor = 'pointer';
    fixedPluginButton.style.pointerEvents = 'auto';
    
    // Événement pour fermer le configurateur
    if (fixedPluginCloseButton) {
        fixedPluginCloseButton.addEventListener('click', function(e) {
            e.preventDefault();
            e.stopPropagation();
            closeFixedPlugin();
        });
    }
    
    // Fermer en cliquant à l'extérieur (avec délai)
    setTimeout(function() {
        document.addEventListener('click', function(e) {
            if (isFixedPluginOpen && !fixedPlugin.contains(e.target) && !fixedPluginButton.contains(e.target)) {
                closeFixedPlugin();
            }
        });
    }, 100);
    
    // Initialiser les couleurs sauvegardées
    loadSavedSettings();
    
    console.log('✅ Configurateur d\'affichage initialisé avec succès');
    console.log('📍 Bouton trouvé:', fixedPluginButton);
}

/**
 * Ouvre/ferme le configurateur
 */
function toggleFixedPlugin() {
    if (isFixedPluginOpen) {
        closeFixedPlugin();
    } else {
        openFixedPlugin();
    }
}

/**
 * Ouvre le configurateur
 */
function openFixedPlugin() {
    const fixedPlugin = document.querySelector('.fixed-plugin');
    const fixedPluginButton = document.querySelector('.fixed-plugin-button');
    
    if (fixedPlugin) {
        // Retirer d'abord pour forcer l'animation
        fixedPlugin.classList.remove('show');
        
        // Ajouter avec un petit délai pour l'animation
        setTimeout(function() {
            fixedPlugin.classList.add('show');
            fixedPlugin.style.display = 'block';
            fixedPlugin.style.visibility = 'visible';
            isFixedPluginOpen = true;
            console.log('🔧 Configurateur d\'affichage ouvert');
        }, 50);
        
        // Effet visuel sur le bouton
        if (fixedPluginButton) {
            fixedPluginButton.style.transform = 'scale(1.2)';
            setTimeout(function() {
                fixedPluginButton.style.transform = 'scale(1)';
            }, 200);
        }
    }
}

/**
 * Ferme le configurateur
 */
function closeFixedPlugin() {
    const fixedPlugin = document.querySelector('.fixed-plugin');
    if (fixedPlugin) {
        fixedPlugin.classList.remove('show');
        
        // Masquer après l'animation
        setTimeout(function() {
            if (!isFixedPluginOpen) {
                fixedPlugin.style.visibility = 'hidden';
            }
        }, 300);
        
        isFixedPluginOpen = false;
        console.log('🔧 Configurateur d\'affichage fermé');
    }
}

/**
 * Change la couleur de la sidebar
 * @param {Element} element - L'élément cliqué
 */
function sidebarColor(element) {
    const color = element.getAttribute('data-color');
    const sidenav = document.querySelector('.sidenav');
    
    if (!sidenav) {
        console.error('Sidebar non trouvée');
        return;
    }
    
    // Supprimer toutes les classes de couleur existantes
    sidenav.classList.remove('bg-gradient-primary', 'bg-gradient-dark', 'bg-gradient-info', 
                           'bg-gradient-success', 'bg-gradient-warning', 'bg-gradient-danger');
    
    // Ajouter la nouvelle classe de couleur
    if (color !== 'transparent') {
        sidenav.classList.add('bg-gradient-' + color);
    }
    
    // Mettre à jour l'état actif
    document.querySelectorAll('.badge-colors .badge').forEach(badge => {
        badge.classList.remove('active');
    });
    element.classList.add('active');
    
    // Sauvegarder la couleur
    localStorage.setItem('mombongo_sidebar_color', color);
    
    console.log('🎨 Couleur de la sidebar changée:', color);
}

/**
 * Change la couleur de la navbar
 * @param {Element} element - L'élément cliqué
 */
function navbarColor(element) {
    const color = element.getAttribute('data-color');
    const navbar = document.querySelector('.navbar');
    
    if (!navbar) {
        console.error('Navbar non trouvée');
        return;
    }
    
    // Supprimer toutes les classes de couleur existantes
    navbar.classList.remove('bg-gradient-primary', 'bg-gradient-dark', 'bg-gradient-info', 
                          'bg-gradient-success', 'bg-gradient-warning', 'bg-gradient-danger');
    
    // Ajouter la nouvelle classe de couleur
    if (color !== 'transparent') {
        navbar.classList.add('bg-gradient-' + color);
    }
    
    // Mettre à jour l'état actif
    document.querySelectorAll('.navbar-colors .badge').forEach(badge => {
        badge.classList.remove('active');
    });
    element.classList.add('active');
    
    // Sauvegarder la couleur
    localStorage.setItem('mombongo_navbar_color', color);
    
    console.log('🎨 Couleur de la navbar changée:', color);
}

/**
 * Change la couleur de fond
 * @param {Element} element - L'élément cliqué
 */
function backgroundColor(element) {
    const color = element.getAttribute('data-color');
    const body = document.body;
    
    if (!body) {
        console.error('Body non trouvé');
        return;
    }
    
    // Supprimer toutes les classes de couleur existantes
    body.classList.remove('bg-gray-100', 'bg-gray-200', 'bg-gray-300', 'bg-light');
    
    // Ajouter la nouvelle classe de couleur
    if (color !== 'transparent') {
        body.classList.add('bg-' + color);
    }
    
    // Mettre à jour l'état actif
    document.querySelectorAll('.background-colors .badge').forEach(badge => {
        badge.classList.remove('active');
    });
    element.classList.add('active');
    
    // Sauvegarder la couleur
    localStorage.setItem('mombongo_background_color', color);
    
    console.log('🎨 Couleur de fond changée:', color);
}

/**
 * Active/désactive le mode sombre
 */
function toggleDarkMode() {
    const body = document.body;
    const isDark = body.classList.contains('dark-version');
    
    if (isDark) {
        body.classList.remove('dark-version');
        localStorage.setItem('mombongo_dark_mode', 'false');
        console.log('☀️ Mode sombre désactivé');
    } else {
        body.classList.add('dark-version');
        localStorage.setItem('mombongo_dark_mode', 'true');
        console.log('🌙 Mode sombre activé');
    }
}

/**
 * Change la taille de la sidebar
 * @param {Element} element - L'élément cliqué
 */
function sidebarSize(element) {
    const size = element.getAttribute('data-size');
    const sidenav = document.querySelector('.sidenav');
    
    if (!sidenav) {
        console.error('Sidebar non trouvée');
        return;
    }
    
    // Supprimer toutes les classes de taille existantes
    sidenav.classList.remove('sidenav-mini', 'sidenav-normal');
    
    // Ajouter la nouvelle classe de taille
    if (size === 'mini') {
        sidenav.classList.add('sidenav-mini');
    }
    
    // Mettre à jour l'état actif
    document.querySelectorAll('.sidebar-size .badge').forEach(badge => {
        badge.classList.remove('active');
    });
    element.classList.add('active');
    
    // Sauvegarder la taille
    localStorage.setItem('mombongo_sidebar_size', size);
    
    console.log('📏 Taille de la sidebar changée:', size);
}

/**
 * Réinitialise tous les paramètres
 */
function resetSettings() {
    // Supprimer tous les paramètres sauvegardés
    localStorage.removeItem('mombongo_sidebar_color');
    localStorage.removeItem('mombongo_navbar_color');
    localStorage.removeItem('mombongo_background_color');
    localStorage.removeItem('mombongo_dark_mode');
    localStorage.removeItem('mombongo_sidebar_size');
    
    // Recharger la page pour appliquer les paramètres par défaut
    window.location.reload();
    
    console.log('🔄 Paramètres réinitialisés');
}

/**
 * Sauvegarde tous les paramètres actuels
 */
function saveSettings() {
    const settings = {
        sidebarColor: document.querySelector('.badge-colors .badge.active')?.getAttribute('data-color') || 'dark',
        navbarColor: document.querySelector('.navbar-colors .badge.active')?.getAttribute('data-color') || 'dark',
        backgroundColor: document.querySelector('.background-colors .badge.active')?.getAttribute('data-color') || 'gray-100',
        darkMode: document.body.classList.contains('dark-version'),
        sidebarSize: document.querySelector('.sidebar-size .badge.active')?.getAttribute('data-size') || 'normal'
    };
    
    localStorage.setItem('mombongo_dashboard_settings', JSON.stringify(settings));
    
    console.log('💾 Paramètres sauvegardés:', settings);
    
    // Afficher une notification de succès
    showNotification('Paramètres sauvegardés avec succès!', 'success');
}

/**
 * Charge les paramètres sauvegardés
 */
function loadSavedSettings() {
    const sidebarColor = localStorage.getItem('mombongo_sidebar_color');
    const navbarColor = localStorage.getItem('mombongo_navbar_color');
    const backgroundColor = localStorage.getItem('mombongo_background_color');
    const darkMode = localStorage.getItem('mombongo_dark_mode') === 'true';
    const sidebarSize = localStorage.getItem('mombongo_sidebar_size');
    
    // Appliquer la couleur de la sidebar
    if (sidebarColor) {
        const sidebarBadge = document.querySelector(`.badge-colors .badge[data-color="${sidebarColor}"]`);
        if (sidebarBadge) {
            sidebarColor(sidebarBadge);
        }
    }
    
    // Appliquer la couleur de la navbar
    if (navbarColor) {
        const navbarBadge = document.querySelector(`.navbar-colors .badge[data-color="${navbarColor}"]`);
        if (navbarBadge) {
            navbarColor(navbarBadge);
        }
    }
    
    // Appliquer la couleur de fond
    if (backgroundColor) {
        const backgroundBadge = document.querySelector(`.background-colors .badge[data-color="${backgroundColor}"]`);
        if (backgroundBadge) {
            backgroundColor(backgroundBadge);
        }
    }
    
    // Appliquer le mode sombre
    if (darkMode) {
        document.body.classList.add('dark-version');
    }
    
    // Appliquer la taille de la sidebar
    if (sidebarSize) {
        const sizeBadge = document.querySelector(`.sidebar-size .badge[data-color="${sidebarSize}"]`);
        if (sizeBadge) {
            sidebarSize(sizeBadge);
        }
    }
    
    console.log('📥 Paramètres chargés');
}

/**
 * Affiche une notification
 * @param {string} message - Le message à afficher
 * @param {string} type - Le type de notification (success, error, info)
 */
function showNotification(message, type = 'info') {
    // Créer l'élément de notification
    const notification = document.createElement('div');
    notification.className = `alert alert-${type} alert-dismissible fade show position-fixed`;
    notification.style.cssText = 'top: 20px; right: 20px; z-index: 9999; min-width: 300px;';
    notification.innerHTML = `
        ${message}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    // Ajouter à la page
    document.body.appendChild(notification);
    
    // Supprimer automatiquement après 3 secondes
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Exposer les fonctions globalement
window.sidebarColor = sidebarColor;
window.navbarColor = navbarColor;
window.backgroundColor = backgroundColor;
window.toggleDarkMode = toggleDarkMode;
window.sidebarSize = sidebarSize;
window.resetSettings = resetSettings;
window.saveSettings = saveSettings;
