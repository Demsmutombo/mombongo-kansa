/**
 * Version simplifiée du Configurateur d'Affichage
 * Pour les pages qui n'ont pas le panneau complet
 */

// Variables globales
let isSimpleFixedPluginOpen = false;

// Initialisation du configurateur simple
document.addEventListener('DOMContentLoaded', function() {
    initializeSimpleFixedPlugin();
});

/**
 * Initialise le configurateur simple
 */
function initializeSimpleFixedPlugin() {
    // Vérifier si le configurateur complet existe déjà
    if (document.querySelector('.fixed-plugin')) {
        console.log('Configurateur complet déjà présent');
        return;
    }
    
    // Créer le configurateur simple
    createSimpleFixedPlugin();
    console.log('✅ Configurateur simple initialisé');
}

/**
 * Crée le configurateur simple
 */
function createSimpleFixedPlugin() {
    // Bouton d'ouverture
    const fixedPluginButton = document.createElement('a');
    fixedPluginButton.className = 'fixed-plugin-button text-dark position-fixed px-3 py-2';
    fixedPluginButton.style.cssText = 'top: 120px; right: 10px; z-index: 1032; background: var(--mombongo-primary); color: white; border-radius: 50%; width: 50px; height: 50px; display: flex; align-items: center; justify-content: center; box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);';
    fixedPluginButton.innerHTML = '<i class="material-symbols-rounded py-2">settings</i>';
    fixedPluginButton.addEventListener('click', toggleSimpleFixedPlugin);
    
    // Panneau du configurateur
    const fixedPlugin = document.createElement('div');
    fixedPlugin.className = 'fixed-plugin';
    fixedPlugin.style.cssText = 'position: fixed; top: 120px; right: 0; width: 350px; background: white; z-index: 1031; border-radius: 0.5rem; text-align: left; box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.1); transform: translateX(100%); transition: all 0.3s ease;';
    
    fixedPlugin.innerHTML = `
      <div class="card shadow-lg">
        <div class="card-header pb-0 pt-3">
          <div class="float-start">
            <h5 class="mt-3 mb-0">Paramètres d'Affichage</h5>
            <p>Personnalisez l'apparence du tableau de bord.</p>
          </div>
          <div class="float-end mt-4">
            <button class="btn btn-link text-dark p-0 fixed-plugin-close-button">
              <i class="material-symbols-rounded">clear</i>
            </button>
          </div>
        </div>
        <hr class="horizontal dark my-1">
        <div class="card-body pt-sm-3 pt-0">
          <!-- Sidebar Colors -->
          <div>
            <h6 class="mb-0">Couleurs de la Barre Latérale</h6>
          </div>
          <div class="badge-colors my-2 text-start">
            <span class="badge filter bg-gradient-primary" data-color="primary" onclick="sidebarColor(this)"></span>
            <span class="badge filter bg-gradient-dark active" data-color="dark" onclick="sidebarColor(this)"></span>
            <span class="badge filter bg-gradient-info" data-color="info" onclick="sidebarColor(this)"></span>
            <span class="badge filter bg-gradient-success" data-color="success" onclick="sidebarColor(this)"></span>
            <span class="badge filter bg-gradient-warning" data-color="warning" onclick="sidebarColor(this)"></span>
            <span class="badge filter bg-gradient-danger" data-color="danger" onclick="sidebarColor(this)"></span>
          </div>
          
          <!-- Dark Mode Toggle -->
          <hr class="horizontal dark my-3">
          <div class="mt-2 d-flex">
            <h6 class="mb-0">Mode Sombre</h6>
            <div class="form-check form-switch ps-0 ms-auto my-auto">
              <input class="form-check-input mt-1 ms-auto" type="checkbox" id="dark-version-simple" onclick="toggleDarkMode()">
              <label class="form-check-label text-body ms-3 text-truncate" for="dark-version-simple">
                <span class="input-group-text text-body"><i class="fas fa-moon text-dark me-2" aria-hidden="true"></i></span>
              </label>
            </div>
          </div>
          
          <!-- Action Buttons -->
          <hr class="horizontal dark my-3">
          <div class="d-flex flex-column gap-2">
            <button class="btn bg-gradient-primary w-100" onclick="saveSettings()">
              <i class="fas fa-save me-2"></i>Sauvegarder
            </button>
            <button class="btn btn-outline-secondary w-100" onclick="resetSettings()">
              <i class="fas fa-undo me-2"></i>Réinitialiser
            </button>
          </div>
          
          <!-- Info -->
          <div class="mt-3 text-center">
            <small class="text-muted">
              <i class="fas fa-info-circle me-1"></i>
              Les paramètres sont sauvegardés automatiquement
            </small>
          </div>
        </div>
      </div>
    `;
    
    // Ajouter les éléments au DOM
    document.body.appendChild(fixedPluginButton);
    document.body.appendChild(fixedPlugin);
    
    // Événements
    const closeButton = fixedPlugin.querySelector('.fixed-plugin-close-button');
    closeButton.addEventListener('click', closeSimpleFixedPlugin);
    
    // Fermer en cliquant à l'extérieur
    document.addEventListener('click', function(e) {
        if (isSimpleFixedPluginOpen && !fixedPlugin.contains(e.target) && !fixedPluginButton.contains(e.target)) {
            closeSimpleFixedPlugin();
        }
    });
    
    // Charger les paramètres sauvegardés
    loadSavedSettings();
}

/**
 * Ouvre/ferme le configurateur simple
 */
function toggleSimpleFixedPlugin() {
    if (isSimpleFixedPluginOpen) {
        closeSimpleFixedPlugin();
    } else {
        openSimpleFixedPlugin();
    }
}

/**
 * Ouvre le configurateur simple
 */
function openSimpleFixedPlugin() {
    const fixedPlugin = document.querySelector('.fixed-plugin');
    if (fixedPlugin) {
        fixedPlugin.style.transform = 'translateX(0)';
        isSimpleFixedPluginOpen = true;
        console.log('🔧 Configurateur simple ouvert');
    }
}

/**
 * Ferme le configurateur simple
 */
function closeSimpleFixedPlugin() {
    const fixedPlugin = document.querySelector('.fixed-plugin');
    if (fixedPlugin) {
        fixedPlugin.style.transform = 'translateX(100%)';
        isSimpleFixedPluginOpen = false;
        console.log('🔧 Configurateur simple fermé');
    }
}




