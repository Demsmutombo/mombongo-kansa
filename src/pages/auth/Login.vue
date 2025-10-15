<template>
  <div class="login-page">
    <!-- Navbar transparente -->
    <div class="container position-sticky z-index-sticky top-0">
      <div class="row">
        <div class="col-12">
          <nav class="navbar blur border-radius-xl top-0 z-index-3 shadow position-absolute my-3 py-3 start-0 end-0 mx-4">
            <div class="container-fluid ps-4 pe-4">
              <a class="navbar-brand font-weight-bolder mx-auto text-center d-flex align-items-center justify-content-center" href="#">
                <i class="material-symbols-rounded me-2 text-info" style="font-size: 2rem;">business_center</i>
                <span style="font-size: 1.5rem; letter-spacing: 0.05em; background: linear-gradient(310deg, #17a2b8 0%, #007bff 100%); -webkit-background-clip: text; -webkit-text-fill-color: transparent; font-weight: 900;">MOMBONGO</span>
              </a>
            </div>
          </nav>
        </div>
      </div>
    </div>

    <!-- Contenu principal -->
    <main class="main-content">
      <div class="page-header align-items-center justify-content-center d-flex" style="height: 100vh; overflow: hidden;">
        <div class="container-fluid px-4">
          <div class="row justify-content-center align-items-center" style="height: 100%; padding-top: 60px;">
            <div class="col-xl-4 col-lg-5 col-md-6 col-12">
              <div class="card z-index-0 fadeIn3 fadeInBottom shadow-lg" style="max-width: 420px; margin: 0 auto;">
                <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
                  <div class="bg-gradient-info shadow-info border-radius-lg py-3 pe-1">
                    <h4 class="text-white font-weight-bolder text-center mt-1 mb-1" style="font-size: 1.3rem;">
                      <i class="material-symbols-rounded me-2 align-middle">lock_person</i>
                      Connexion
                    </h4>
                    <p class="text-white text-center mb-1 opacity-8" style="font-size: 0.85rem; font-weight: 500;">Plateforme de Gestion d'Entreprise</p>
                  </div>
                </div>
                <div class="card-body px-4 py-3">
                  <form role="form" class="text-start" @submit.prevent="handleLogin">
                    <!-- Alert -->
                    <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
                      <i class="fas fa-times-circle me-2"></i>
                      {{ errorMessage }}
                      <button type="button" class="btn-close" @click="errorMessage = ''"></button>
                    </div>

                    <!-- Identifiant ou Email -->
                    <div class="input-group input-group-outline my-3">
                      <label class="form-label">Identifiant ou Email</label>
                      <input 
                        v-model="form.email" 
                        type="text" 
                        class="form-control" 
                        required
                        placeholder="Ex: LJC-1001 ou email@societe.com"
                        style="height: 42px; padding-top: 8px;"
                      />
                    </div>
                    <small v-if="isIdentifiantFormat" class="text-info d-block mt-n2 mb-2">
                      <i class="material-symbols-rounded" style="font-size: 14px; vertical-align: middle;">info</i>
                      Connexion par identifiant de société
                    </small>

                    <!-- Password -->
                    <div class="input-group input-group-outline my-3">
                      <label class="form-label">Mot de passe</label>
                      <input 
                        v-model="form.password" 
                        type="password" 
                        class="form-control" 
                        required
                        style="height: 42px; padding-top: 8px;"
                      />
                    </div>

                    <!-- Remember me -->
                    <div class="form-check form-switch d-flex align-items-center my-3">
                      <input 
                        v-model="form.remember" 
                        class="form-check-input" 
                        type="checkbox" 
                        id="rememberMe"
                      />
                      <label class="form-check-label mb-0 ms-3" for="rememberMe">
                        Se souvenir de moi
                      </label>
                    </div>

                    <!-- Submit button -->
                    <div class="text-center">
                      <button 
                        type="submit" 
                        class="btn bg-gradient-info w-100 my-4 mb-3"
                        :disabled="loading"
                        style="height: 42px; font-size: 0.95rem; font-weight: 600;"
                      >
                        <span v-if="loading">
                          <i class="material-symbols-rounded me-2 align-middle">progress_activity</i>
                          Connexion en cours...
                        </span>
                        <span v-else>
                          <i class="material-symbols-rounded me-2 align-middle">login</i>
                          Se connecter
                        </span>
                      </button>
                    </div>

                    <!-- Register link -->
                    <p class="mt-3 mb-3 text-sm text-center">
                      Pas encore de compte?
                      <router-link to="/register" class="text-info text-gradient font-weight-bold">
                        S'inscrire
                      </router-link>
                    </p>
                  </form>
                </div>
              </div>
              
              <!-- Footer en dehors du formulaire -->
              <div class="text-center mt-2">
                <div class="footer-transparent">
                  <p class="text-white mb-0" style="font-size: 0.7rem; opacity: 0.8;">
                    © 2024 <span class="font-weight-bold" style="color: #17a2b8;">Kansa Business</span> - Tous droits réservés
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import utilisateursApi from '@/api/utilisateurs'
import { loginTest, afficherComptesTest } from '@/utils/testAuth'
import Swal from 'sweetalert2'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const errorMessage = ref('')

const form = ref({
  email: '',
  password: '',
  remember: false
})

// Détecter si l'input est un identifiant (format XXX-XXXX)
const isIdentifiantFormat = computed(() => {
  const identifiantRegex = /^[A-Z]{2,3}-\d{4}$/i
  return identifiantRegex.test(form.value.email.trim())
})

async function handleLogin() {
  loading.value = true
  errorMessage.value = ''

  try {
    const loginValue = form.value.email.trim()
    
    console.log('🔐 Tentative de connexion avec:', {
      login: loginValue,
      type: isIdentifiantFormat.value ? 'identifiant' : 'email',
      passwordLength: form.value.password.length
    })

    let response
    let user
    
    // Connexion par identifiant de société
    if (isIdentifiantFormat.value) {
      console.log('🏢 Connexion par identifiant de société')
      
      try {
        // Essayer d'abord l'API
        response = await utilisateursApi.loginParIdentifiant(
          loginValue,
          form.value.password
        )
        
        // Sauvegarder le token et les infos dans le store
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
          await authStore.checkAuth()
        }
        
        user = authStore.user
      } catch (apiError) {
        // Si l'API échoue, utiliser le mode TEST
        console.log('⚠️ API non disponible, utilisation du MODE TEST')
        console.log('🧪 Affichage des comptes disponibles:')
        afficherComptesTest()
        
        response = await loginTest(loginValue, form.value.password)
        
        // Sauvegarder pour le mode test
        const token = response.data.token
        const userData = response.data.utilisateur
        
        localStorage.setItem('mombongo_auth_token', token)
        localStorage.setItem('mombongo_user_data', JSON.stringify(userData))
        
        // Mettre à jour le store manuellement
        authStore.token = token
        authStore.user = userData
        
        user = userData
      }
    } 
    // Connexion classique par email (Super-Admin)
    else {
      console.log('👤 Connexion par email (Super-Admin)')
      response = await authStore.login({
        email: loginValue,
        password: form.value.password
      })
      
      user = authStore.user
    }

    console.log('✅ Connexion réussie!')
    console.log('📡 Réponse complète:', response)
    console.log('👤 Utilisateur du store:', user)
    
    // Attendre un peu pour que le store soit mis à jour
    await new Promise(resolve => setTimeout(resolve, 100))

    // Construire le nom complet : prénom + nom + postnom depuis le store
    const prenom = user?.prenom || user?.prenomUtilisateur || ''
    const nom = user?.nom || user?.nomUtilisateur || ''
    const postNom = user?.postNom || user?.postNomUtilisateur || ''
    const nomComplet = `${prenom} ${nom} ${postNom}`.trim() || user?.login || 'Utilisateur'
    
    console.log('📝 Nom complet à afficher:', nomComplet)
    console.log('📝 Détails:', { prenom, nom, postNom })
    
    await Swal.fire({
      icon: 'success',
      title: 'Bienvenue !',
      text: nomComplet,
      showConfirmButton: false,
      timer: 2500,
      timerProgressBar: true,
      width: '450px',
      padding: '2rem',
      backdrop: true,
      allowOutsideClick: false,
      customClass: {
        popup: 'swal-compact',
        title: 'swal-title-custom',
        htmlContainer: 'swal-text-custom'
      }
    })

    // Redirection selon le type d'utilisateur
    if (isIdentifiantFormat.value && user?.idSociete) {
      // Client de société → Espace société
      router.push(`/societe/${user.idSociete}/dashboard`)
    } else {
      // Super-Admin → Gestion des sociétés
      router.push('/superadmin/societes')
    }
  } catch (error) {
    console.error('❌ Erreur de connexion:', error)
    console.error('📡 Réponse API:', error.response?.data)
    console.error('📊 Status:', error.response?.status)
    
    // Message d'erreur détaillé avec SweetAlert
    let errorMsg = ''
    if (error.response) {
      if (error.response.status === 401) {
        errorMsg = isIdentifiantFormat.value 
          ? 'Identifiant ou mot de passe incorrect' 
          : 'Email ou mot de passe incorrect'
      } else if (error.response.status === 404) {
        errorMsg = isIdentifiantFormat.value 
          ? 'Identifiant de société non trouvé' 
          : 'Utilisateur non trouvé'
      } else if (error.response.status === 500) {
        errorMsg = 'Erreur serveur. Veuillez réessayer.'
      } else {
        errorMsg = error.response?.data?.message || error.response?.data?.Message || 'Erreur de connexion'
      }
    } else if (error.request) {
      errorMsg = 'Impossible de joindre le serveur. Vérifiez votre connexion.'
    } else {
      errorMsg = error.message || 'Erreur de connexion'
    }

    await Swal.fire({
      icon: 'error',
      title: 'Erreur de connexion',
      text: errorMsg,
      confirmButtonText: 'Réessayer',
      confirmButtonColor: '#dc3545'
    })
  } finally {
    loading.value = false
  }
}

// Gérer les labels flottants Material Design
onMounted(() => {
  const inputs = document.querySelectorAll('.input-group-outline input')
  inputs.forEach(input => {
    input.addEventListener('focus', function() {
      this.parentElement.classList.add('is-focused')
    })
    
    input.addEventListener('blur', function() {
      this.parentElement.classList.remove('is-focused')
      if (this.value !== '') {
        this.parentElement.classList.add('is-filled')
      } else {
        this.parentElement.classList.remove('is-filled')
      }
    })
  })
})
</script>

<style>
/* Styles globaux pour SweetAlert */
.swal-compact {
  border-radius: 16px !important;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.2) !important;
}

.swal-title-custom {
  font-size: 1.5rem !important;
  font-weight: 700 !important;
  color: #17a2b8 !important;
  margin-bottom: 0.5rem !important;
}

.swal-text-custom {
  font-size: 1.1rem !important;
  font-weight: 500 !important;
  color: #344767 !important;
  margin-top: 0 !important;
}

.swal2-icon.swal2-success {
  border-color: #17a2b8 !important;
}

.swal2-icon.swal2-success [class^='swal2-success-line'] {
  background-color: #17a2b8 !important;
}

.swal2-icon.swal2-success .swal2-success-ring {
  border-color: rgba(23, 162, 184, 0.3) !important;
}

.swal2-timer-progress-bar {
  background: #17a2b8 !important;
}
</style>

<style scoped>
/* Page complète */
.login-page {
  height: 100vh;
  width: 100%;
  position: relative;
  margin: 0;
  padding: 0;
  overflow: hidden;
}

/* Arrière-plan sombre, grisé et élégant */
.page-header {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 50%, #0f3460 100%);
  position: relative;
  overflow: hidden;
  height: 100vh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
}

.main-content {
  width: 100%;
  height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
}

/* Effet de grille subtile */
.page-header::before {
  content: '';
  position: absolute;
  width: 100%;
  height: 100%;
  background-image: 
    linear-gradient(rgba(255,255,255,0.03) 1px, transparent 1px),
    linear-gradient(90deg, rgba(255,255,255,0.03) 1px, transparent 1px);
  background-size: 50px 50px;
  top: 0;
  left: 0;
}

/* Cercles transparents subtils */
.page-header::after {
  content: '';
  position: absolute;
  width: 600px;
  height: 600px;
  background: radial-gradient(circle, rgba(23, 162, 184, 0.1) 0%, transparent 70%);
  border-radius: 50%;
  top: -200px;
  right: -200px;
  opacity: 0.5;
}

/* Card avec effet glassmorphism */
.card {
  backdrop-filter: blur(10px);
  background: rgba(255, 255, 255, 0.98) !important;
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 16px;
  max-width: 400px;
  margin: 0 auto;
}

/* Navbar avec transparence */
.navbar.blur {
  backdrop-filter: blur(20px);
  background: rgba(255, 255, 255, 0.95) !important;
  border: 1px solid rgba(255, 255, 255, 0.3);
}

/* Styles pour les labels flottants */
.input-group-outline.is-focused .form-label {
  color: #17a2b8;
  transform: translateY(-1.8rem) scale(0.85);
  transition: all 0.3s ease;
}

.input-group-outline.is-filled .form-label {
  transform: translateY(-1.8rem) scale(0.85);
  transition: all 0.3s ease;
}

.input-group-outline .form-label {
  transition: all 0.3s ease;
  position: absolute;
  top: 12px;
  left: 12px;
  pointer-events: none;
  z-index: 1;
}

.input-group-outline .form-control {
  padding-top: 20px;
  transition: all 0.3s ease;
}

/* Animation du bouton */
.btn.bg-gradient-info {
  transition: all 0.3s ease;
}

.btn.bg-gradient-info:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(23, 162, 184, 0.3);
}

/* Animation de la carte */
.fadeIn3 {
  animation: fadeInUp 0.6s ease-out;
}

.fadeInBottom {
  animation: fadeInBottom 0.8s ease-out;
}

@keyframes fadeInUp {
  from {
    opacity: 0;
    transform: translateY(30px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes fadeInBottom {
  from {
    opacity: 0;
    transform: translateY(50px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Footer transparent */
.footer-transparent {
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(10px);
  border-radius: 12px;
  padding: 12px 20px;
  border: 1px solid rgba(255, 255, 255, 0.2);
}
</style>

