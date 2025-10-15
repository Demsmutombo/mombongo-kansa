<template>
  <div class="profile-page">
    <!-- Arrière-plan avec image -->
    <div class="profile-background">
      <div class="background-overlay"></div>
    </div>

    <!-- Contenu principal -->
    <div class="container-fluid py-4">
      <div class="row justify-content-center">
        <div class="col-xl-10 col-lg-12">
          <!-- Carte profil principale -->
          <div class="card profile-card">
            <div class="card-body">
              <!-- En-tête avec photo et navigation -->
              <div class="row align-items-center mb-3">
                <div class="col-md-6">
                  <div class="d-flex align-items-center">
                    <div class="profile-avatar me-3">
                      <img :src="avatarUrl" alt="Avatar" class="avatar-img" @error="handleImageError">
                    </div>
                    <div>
                      <h5 class="mb-1 text-dark font-weight-bold">{{ user?.nomComplet || 'Utilisateur' }}</h5>
                      <p class="text-muted mb-0 text-sm">{{ user?.role || 'N/A' }}</p>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="d-flex justify-content-end">
                    <button @click="goBack" class="btn btn-outline-secondary btn-sm me-1">
                      <i class="material-symbols-rounded me-1">home</i>
                      App
                    </button>
                    <button class="btn btn-outline-secondary btn-sm me-1">
                      <i class="material-symbols-rounded me-1">mail</i>
                      Messages
                    </button>
                    <button class="btn btn-outline-secondary btn-sm">
                      <i class="material-symbols-rounded me-1">settings</i>
                      Settings
                    </button>
                  </div>
                </div>
              </div>

              <!-- Contenu principal - Layout en grille compact -->
              <div class="row g-2">
                <!-- Informations du profil - 2 colonnes -->
                <div class="col-lg-8">
                  <div class="profile-info-section">
                    <h6 class="font-weight-bold mb-2">Profile Information</h6>
                    
                    <!-- Grille d'informations en 2 colonnes -->
                    <div class="row g-2">
                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">person</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Nom Complet:</span>
                            <span class="info-value-small">{{ user?.nomComplet || 'N/A' }}</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">key</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Login:</span>
                            <span class="info-value-small">{{ user?.login || 'N/A' }}</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">email</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Email:</span>
                            <span class="info-value-small">{{ user?.email || 'Non renseigné' }}</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">phone</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Téléphone:</span>
                            <span class="info-value-small">{{ user?.telephone || 'N/A' }}</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">work</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Rôle:</span>
                            <span class="info-value-small">{{ user?.role || 'N/A' }}</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">location_on</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Site:</span>
                            <span class="info-value-small">{{ user?.ville || 'N/A' }} (ID: {{ user?.idSite || 'N/A' }})</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">business</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Société:</span>
                            <span class="info-value-small">Mombongo (ID: {{ user?.idUtilisateur || 'N/A' }})</span>
                          </div>
                        </div>
                      </div>

                      <div class="col-md-6">
                        <div class="info-item-compact">
                          <div class="info-icon-small">
                            <i class="material-symbols-rounded">schedule</i>
                          </div>
                          <div class="info-content-compact">
                            <span class="info-label-small">Dernière connexion:</span>
                            <span class="info-value-small">{{ lastConnection }}</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <!-- Statistiques et actions - 1 colonne -->
                <div class="col-lg-4">
                  <div class="stats-section">
                    <h6 class="font-weight-bold mb-2">Statistiques</h6>
                    
                    <!-- Cartes de statistiques empilées -->
                    <div class="stat-card-vertical mb-2">
                      <div class="stat-icon-small bg-info">
                        <i class="material-symbols-rounded">group</i>
                      </div>
                      <div class="stat-content-vertical">
                        <h5 class="stat-number-small">0</h5>
                        <p class="stat-label-small">Utilisateurs Totaux</p>
                      </div>
                    </div>

                    <div class="stat-card-vertical mb-2">
                      <div class="stat-icon-small bg-success">
                        <i class="material-symbols-rounded">check_circle</i>
                      </div>
                      <div class="stat-content-vertical">
                        <h5 class="stat-number-small">0</h5>
                        <p class="stat-label-small">Utilisateurs Actifs</p>
                      </div>
                    </div>

                    <!-- Outil capture d'écran compact -->
                    <div class="screenshot-tool-compact">
                      <div class="tool-icon-small">
                        <i class="material-symbols-rounded">content_cut</i>
                      </div>
                      <span>Capture d'écran</span>
                    </div>
                  </div>
                </div>
              </div>

              <!-- Section gestion des utilisateurs - Pleine largeur -->
              <div class="row mt-2">
                <div class="col-12">
                  <div class="user-management-section-compact">
                    <div class="d-flex align-items-center justify-content-between">
                      <div class="d-flex align-items-center">
                        <div class="management-icon-small me-2">
                          <i class="material-symbols-rounded">group</i>
                        </div>
                        <div>
                          <h6 class="font-weight-bold mb-0">Gestion des Utilisateurs</h6>
                          <p class="text-muted mb-0 text-xs">Gérez les utilisateurs et leurs rôles</p>
                        </div>
                      </div>
                      <button class="btn btn-primary btn-sm">
                        <i class="material-symbols-rounded me-1">add</i>
                        + Nouvel Utilisateur
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer en bas -->
    <div class="footer-container">
      <Footer />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import Swal from 'sweetalert2'
import Footer from '@/components/Footer.vue'

const router = useRouter()
const authStore = useAuthStore()
const user = ref(authStore.user)

// URL de l'avatar depuis l'API ou placeholder
const avatarUrl = computed(() => {
  console.log('🖼️ Photo utilisateur:', user.value?.photo)
  
  // Si l'API retourne une photo valide, l'utiliser
  if (user.value?.photo && 
      user.value.photo !== '...' && 
      user.value.photo.trim() !== '' &&
      user.value.photo !== 'null' &&
      user.value.photo !== 'undefined') {
    console.log('✅ Utilisation de la photo API:', user.value.photo)
    return user.value.photo
  }
  
  // Sinon, générer un avatar avec l'initiale
  const initial = user.value?.prenom?.charAt(0) || user.value?.nom?.charAt(0) || 'U'
  const placeholderUrl = `https://via.placeholder.com/100x100/17a2b8/ffffff?text=${initial}`
  console.log('🔄 Utilisation du placeholder:', placeholderUrl)
  return placeholderUrl
})

// Date de dernière connexion formatée
const lastConnection = computed(() => {
  if (user.value?.dateLastModification) {
    return new Date(user.value.dateLastModification).toLocaleDateString('fr-FR', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }
  return 'Aujourd\'hui'
})

onMounted(() => {
  console.log('👤 Utilisateur connecté:', user.value)
  console.log('📊 Données complètes:', JSON.stringify(user.value, null, 2))
})

function goBack() {
  router.push('/dashboard')
}

function handleImageError(event) {
  // En cas d'erreur de chargement de l'image, utiliser un placeholder
  const initial = user.value?.prenom?.charAt(0) || 'U'
  event.target.src = `https://via.placeholder.com/100x100/17a2b8/ffffff?text=${initial}`
}
</script>

<style scoped>
.profile-page {
  height: 100vh;
  position: relative;
  background: #f8f9fa;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.profile-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 40vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  background-image: url('https://images.unsplash.com/photo-1564013799919-ab600027ffc6?ixlib=rb-4.0.3&auto=format&fit=crop&w=2070&q=80');
  background-size: cover;
  background-position: center;
  background-attachment: fixed;
  z-index: 1;
}

.background-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0, 0, 0, 0.3);
  backdrop-filter: blur(2px);
}

.container-fluid {
  position: relative;
  z-index: 2;
  margin-top: 15vh;
  flex: 1;
  overflow: hidden;
  display: flex;
  flex-direction: column;
}

.profile-card {
  border: none;
  border-radius: 20px;
  box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  overflow: hidden;
  flex: 1;
  display: flex;
  flex-direction: column;
}

/* Styles pour le footer */
.footer-container {
  position: relative;
  z-index: 2;
  margin-top: auto;
  background: rgba(255, 255, 255, 0.95);
  backdrop-filter: blur(10px);
  border-top: 1px solid rgba(0, 0, 0, 0.1);
}

.profile-avatar {
  position: relative;
}

.avatar-img {
  width: 60px;
  height: 60px;
  border-radius: 12px;
  object-fit: cover;
  border: 2px solid #fff;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  background: #f8f9fa;
}

/* Gestion des erreurs d'image */
.avatar-img[src=""],
.avatar-img:not([src]) {
  background: linear-gradient(135deg, #17a2b8, #138496);
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  font-weight: bold;
  font-size: 1.5rem;
}

.profile-info-section {
  padding: 0.25rem 0;
  height: 100%;
}

/* Styles pour les éléments d'information compacts */
.info-item-compact {
  display: flex;
  align-items: center;
  padding: 0.4rem 0.6rem;
  background: #f8f9fa;
  border-radius: 8px;
  margin-bottom: 0.25rem;
  border: 1px solid #e9ecef;
}

.info-icon-small {
  width: 24px;
  height: 24px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: #17a2b8;
  border-radius: 6px;
  margin-right: 0.5rem;
  color: white;
  flex-shrink: 0;
}

.info-icon-small i {
  font-size: 0.8rem;
}

.info-content-compact {
  flex: 1;
  display: flex;
  flex-direction: column;
}

.info-label-small {
  font-weight: 600;
  color: #495057;
  font-size: 0.7rem;
  margin-bottom: 0.1rem;
  line-height: 1;
}

.info-value-small {
  color: #6c757d;
  font-size: 0.75rem;
  line-height: 1.2;
}

.stats-section {
  padding: 0.25rem 0;
  height: 100%;
  display: flex;
  flex-direction: column;
}

/* Cartes de statistiques verticales compactes */
.stat-card-vertical {
  background: #fff;
  border-radius: 8px;
  padding: 0.6rem;
  box-shadow: 0 1px 6px rgba(0, 0, 0, 0.05);
  border-left: 3px solid #17a2b8;
  display: flex;
  align-items: center;
}

.stat-card-vertical:last-child {
  border-left-color: #28a745;
}

.stat-icon-small {
  width: 28px;
  height: 28px;
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-right: 0.5rem;
  color: white;
  flex-shrink: 0;
}

.stat-icon-small i {
  font-size: 0.9rem;
}

.stat-content-vertical {
  flex: 1;
}

.stat-number-small {
  font-size: 1.1rem;
  font-weight: 700;
  color: #2c3e50;
  margin: 0;
  line-height: 1;
}

.stat-label-small {
  color: #6c757d;
  font-size: 0.65rem;
  margin: 0.1rem 0 0 0;
  font-weight: 500;
  line-height: 1;
}

/* Outil capture d'écran compact */
.screenshot-tool-compact {
  background: #f8f9fa;
  border-radius: 6px;
  padding: 0.4rem 0.6rem;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #6c757d;
  font-weight: 500;
  border: 1px dashed #dee2e6;
  transition: all 0.3s ease;
  font-size: 0.7rem;
}

.screenshot-tool-compact:hover {
  border-color: #17a2b8;
  color: #17a2b8;
}

.tool-icon-small {
  margin-right: 0.3rem;
}

.tool-icon-small i {
  font-size: 0.8rem;
}

/* Section gestion des utilisateurs compacte */
.user-management-section-compact {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 0.6rem;
  border: 1px solid #e9ecef;
}

.management-icon-small {
  width: 28px;
  height: 28px;
  background: linear-gradient(135deg, #17a2b8, #138496);
  border-radius: 6px;
  display: flex;
  align-items: center;
  justify-content: center;
  color: white;
  flex-shrink: 0;
}

.management-icon-small i {
  font-size: 0.9rem;
}

.btn {
  border-radius: 6px;
  font-weight: 500;
  padding: 0.3rem 0.6rem;
  transition: all 0.3s ease;
  font-size: 0.75rem;
}

.btn-outline-secondary {
  border: 1px solid #dee2e6;
  color: #6c757d;
  background: white;
}

.btn-outline-secondary:hover {
  background: #f8f9fa;
  border-color: #adb5bd;
}

.btn-primary {
  background: linear-gradient(135deg, #17a2b8, #138496);
  border: none;
  box-shadow: 0 2px 8px rgba(23, 162, 184, 0.2);
}

.btn-primary:hover {
  transform: translateY(-1px);
  box-shadow: 0 4px 12px rgba(23, 162, 184, 0.3);
}

.font-weight-bold {
  font-weight: 700;
}

.text-muted {
  color: #6c757d !important;
}

.bg-info {
  background: linear-gradient(135deg, #17a2b8, #138496) !important;
}

.bg-success {
  background: linear-gradient(135deg, #28a745, #20c997) !important;
}

/* Responsive */
@media (max-width: 768px) {
  .container-fluid {
    margin-top: 15vh;
  }
  
  .profile-card {
    margin: 0 1rem;
  }
  
  .d-flex.justify-content-end {
    justify-content: flex-start !important;
    margin-top: 1rem;
  }
}
</style>