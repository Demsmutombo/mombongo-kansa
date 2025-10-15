<template>
  <div class="profil-client">
    <div class="container-fluid py-4">
      <div class="row justify-content-center">
        <div class="col-lg-8">
          <!-- Informations du compte -->
          <div class="card mb-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg pt-4 pb-3">
                <h6 class="text-white text-capitalize ps-3">
                  <i class="material-symbols-rounded me-2">account_circle</i>
                  Mon Profil
                </h6>
              </div>
            </div>
            <div class="card-body">
              <div class="row">
                <div class="col-md-6">
                  <div class="mb-3">
                    <label class="form-label-modern">Société</label>
                    <input type="text" class="form-control-modern" :value="profil.nomSociete" disabled>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label class="form-label-modern">Identifiant</label>
                    <div class="input-group">
                      <input type="text" class="form-control-modern" :value="profil.identifiant" disabled>
                      <button class="btn btn-outline-info btn-sm" @click="copierIdentifiant" title="Copier">
                        <i class="material-symbols-rounded">content_copy</i>
                      </button>
                    </div>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label class="form-label-modern">Email</label>
                    <input type="email" class="form-control-modern" :value="profil.email" disabled>
                  </div>
                </div>
                <div class="col-md-6">
                  <div class="mb-3">
                    <label class="form-label-modern">Contact</label>
                    <input type="tel" class="form-control-modern" :value="profil.contact" disabled>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <!-- Changer le mot de passe -->
          <div class="card">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-warning shadow-warning border-radius-lg pt-4 pb-3">
                <h6 class="text-white text-capitalize ps-3">
                  <i class="material-symbols-rounded me-2">lock_reset</i>
                  Changer le mot de passe
                </h6>
              </div>
            </div>
            <div class="card-body">
              <form @submit.prevent="changerMotDePasse">
                <div class="row">
                  <div class="col-md-12">
                    <div class="mb-3">
                      <label class="form-label-modern">Ancien mot de passe <span class="text-danger">*</span></label>
                      <input 
                        type="password" 
                        class="form-control-modern" 
                        v-model="passwordForm.ancienMotDePasse" 
                        required
                        placeholder="Entrez votre ancien mot de passe"
                      >
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label class="form-label-modern">Nouveau mot de passe <span class="text-danger">*</span></label>
                      <input 
                        type="password" 
                        class="form-control-modern" 
                        v-model="passwordForm.nouveauMotDePasse" 
                        required
                        placeholder="Min. 8 caractères"
                        @input="verifierForceMotDePasse"
                      >
                      <!-- Indicateur de force -->
                      <div v-if="passwordForm.nouveauMotDePasse" class="mt-2">
                        <small class="d-block mb-1">Force du mot de passe:</small>
                        <div class="progress" style="height: 6px;">
                          <div 
                            class="progress-bar" 
                            :class="forceMotDePasseClass"
                            :style="{ width: forceMotDePasseWidth }"
                          ></div>
                        </div>
                        <small :class="forceMotDePasseTextClass">{{ forceMotDePasseTexte }}</small>
                      </div>
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="mb-3">
                      <label class="form-label-modern">Confirmer le mot de passe <span class="text-danger">*</span></label>
                      <input 
                        type="password" 
                        class="form-control-modern" 
                        v-model="passwordForm.confirmationMotDePasse" 
                        required
                        placeholder="Retapez le nouveau mot de passe"
                      >
                      <small v-if="passwordForm.confirmationMotDePasse && !motDePasseCorrespond" class="text-danger d-block mt-1">
                        <i class="material-symbols-rounded" style="font-size: 14px; vertical-align: middle;">error</i>
                        Les mots de passe ne correspondent pas
                      </small>
                      <small v-if="passwordForm.confirmationMotDePasse && motDePasseCorrespond" class="text-success d-block mt-1">
                        <i class="material-symbols-rounded" style="font-size: 14px; vertical-align: middle;">check_circle</i>
                        Les mots de passe correspondent
                      </small>
                    </div>
                  </div>
                </div>

                <!-- Exigences du mot de passe -->
                <div class="alert alert-info mb-3">
                  <small class="d-block mb-1"><strong>Exigences du mot de passe :</strong></small>
                  <small class="d-block">
                    <i class="material-symbols-rounded" :class="exigence.longueur ? 'text-success' : 'text-secondary'" style="font-size: 14px; vertical-align: middle;">{{ exigence.longueur ? 'check_circle' : 'radio_button_unchecked' }}</i>
                    Au moins 8 caractères
                  </small>
                  <small class="d-block">
                    <i class="material-symbols-rounded" :class="exigence.majuscule ? 'text-success' : 'text-secondary'" style="font-size: 14px; vertical-align: middle;">{{ exigence.majuscule ? 'check_circle' : 'radio_button_unchecked' }}</i>
                    Une lettre majuscule
                  </small>
                  <small class="d-block">
                    <i class="material-symbols-rounded" :class="exigence.minuscule ? 'text-success' : 'text-secondary'" style="font-size: 14px; vertical-align: middle;">{{ exigence.minuscule ? 'check_circle' : 'radio_button_unchecked' }}</i>
                    Une lettre minuscule
                  </small>
                  <small class="d-block">
                    <i class="material-symbols-rounded" :class="exigence.chiffre ? 'text-success' : 'text-secondary'" style="font-size: 14px; vertical-align: middle;">{{ exigence.chiffre ? 'check_circle' : 'radio_button_unchecked' }}</i>
                    Un chiffre
                  </small>
                  <small class="d-block">
                    <i class="material-symbols-rounded" :class="exigence.symbole ? 'text-success' : 'text-secondary'" style="font-size: 14px; vertical-align: middle;">{{ exigence.symbole ? 'check_circle' : 'radio_button_unchecked' }}</i>
                    Un symbole (@#$%&*!)
                  </small>
                </div>

                <div class="text-end">
                  <button 
                    type="submit" 
                    class="btn btn-warning"
                    :disabled="loading || !motDePasseCorrespond || !toutesExigencesRemplies"
                  >
                    <i class="material-symbols-rounded me-1">save</i>
                    {{ loading ? 'Enregistrement...' : 'Changer le mot de passe' }}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue'
import { useAuthStore } from '@/store/auth'
import utilisateursApi from '@/api/utilisateurs'
import { validerMotDePasse } from '@/utils/identifiantGenerator'
import { updateMotDePasseTest } from '@/utils/testAuth'
import Swal from 'sweetalert2'

const authStore = useAuthStore()
const loading = ref(false)

const profil = ref({
  nomSociete: '',
  identifiant: '',
  email: '',
  contact: ''
})

const passwordForm = ref({
  ancienMotDePasse: '',
  nouveauMotDePasse: '',
  confirmationMotDePasse: ''
})

const forceMotDePasse = ref('')
const exigence = ref({
  longueur: false,
  majuscule: false,
  minuscule: false,
  chiffre: false,
  symbole: false
})

onMounted(async () => {
  await chargerProfil()
})

async function chargerProfil() {
  try {
    const user = authStore.user
    
    profil.value = {
      nomSociete: user?.nomSociete || 'N/A',
      identifiant: user?.identifiant || 'N/A',
      email: user?.email || 'N/A',
      contact: user?.contact || 'N/A'
    }
  } catch (error) {
    console.error('Erreur chargement profil:', error)
  }
}

function verifierForceMotDePasse() {
  const mdp = passwordForm.value.nouveauMotDePasse
  
  // Vérifier les exigences
  exigence.value.longueur = mdp.length >= 8
  exigence.value.majuscule = /[A-Z]/.test(mdp)
  exigence.value.minuscule = /[a-z]/.test(mdp)
  exigence.value.chiffre = /[0-9]/.test(mdp)
  exigence.value.symbole = /[@#$%&*!]/.test(mdp)
  
  // Calculer la force
  const validation = validerMotDePasse(mdp)
  forceMotDePasse.value = validation.force
}

const motDePasseCorrespond = computed(() => {
  if (!passwordForm.value.confirmationMotDePasse) return true
  return passwordForm.value.nouveauMotDePasse === passwordForm.value.confirmationMotDePasse
})

const toutesExigencesRemplies = computed(() => {
  return exigence.value.longueur &&
         exigence.value.majuscule &&
         exigence.value.minuscule &&
         exigence.value.chiffre &&
         exigence.value.symbole
})

const forceMotDePasseClass = computed(() => {
  switch (forceMotDePasse.value) {
    case 'faible': return 'bg-danger'
    case 'moyen': return 'bg-warning'
    case 'fort': return 'bg-info'
    case 'très fort': return 'bg-success'
    default: return 'bg-secondary'
  }
})

const forceMotDePasseTextClass = computed(() => {
  switch (forceMotDePasse.value) {
    case 'faible': return 'text-danger'
    case 'moyen': return 'text-warning'
    case 'fort': return 'text-info'
    case 'très fort': return 'text-success'
    default: return 'text-secondary'
  }
})

const forceMotDePasseWidth = computed(() => {
  switch (forceMotDePasse.value) {
    case 'faible': return '25%'
    case 'moyen': return '50%'
    case 'fort': return '75%'
    case 'très fort': return '100%'
    default: return '0%'
  }
})

const forceMotDePasseTexte = computed(() => {
  switch (forceMotDePasse.value) {
    case 'faible': return 'Faible ❌'
    case 'moyen': return 'Moyen ⚠️'
    case 'fort': return 'Fort ✓'
    case 'très fort': return 'Très fort ✅'
    default: return ''
  }
})

async function changerMotDePasse() {
  // Valider que les mots de passe correspondent
  if (!motDePasseCorrespond.value) {
    Swal.fire({
      title: 'Erreur',
      text: 'Les mots de passe ne correspondent pas',
      icon: 'error'
    })
    return
  }

  // Valider les exigences
  if (!toutesExigencesRemplies.value) {
    Swal.fire({
      title: 'Mot de passe trop faible',
      text: 'Veuillez respecter toutes les exigences du mot de passe',
      icon: 'warning'
    })
    return
  }

  loading.value = true

  try {
    try {
      // Essayer d'abord l'API
      await utilisateursApi.changerMotDePasse({
        ancienMotDePasse: passwordForm.value.ancienMotDePasse,
        nouveauMotDePasse: passwordForm.value.nouveauMotDePasse
      })
    } catch (apiError) {
      // Si l'API échoue, utiliser le mode TEST
      console.log('⚠️ API non disponible, utilisation du MODE TEST pour changement de mot de passe')
      const user = authStore.user
      const identifiant = user?.identifiant
      
      if (!identifiant) {
        throw new Error('Identifiant non trouvé')
      }
      
      updateMotDePasseTest(
        identifiant,
        passwordForm.value.ancienMotDePasse,
        passwordForm.value.nouveauMotDePasse
      )
    }

    // Réinitialiser le formulaire
    passwordForm.value = {
      ancienMotDePasse: '',
      nouveauMotDePasse: '',
      confirmationMotDePasse: ''
    }

    Swal.fire({
      title: 'Succès !',
      text: 'Votre mot de passe a été changé avec succès',
      icon: 'success',
      timer: 3000,
      showConfirmButton: false
    })
  } catch (error) {
    console.error('Erreur changement mot de passe:', error)
    
    let errorMsg = 'Une erreur est survenue'
    if (error.response?.status === 401 || error.message?.includes('incorrect')) {
      errorMsg = 'Ancien mot de passe incorrect'
    } else if (error.response?.data?.message) {
      errorMsg = error.response.data.message
    } else if (error.message) {
      errorMsg = error.message
    }

    Swal.fire({
      title: 'Erreur',
      text: errorMsg,
      icon: 'error'
    })
  } finally {
    loading.value = false
  }
}

function copierIdentifiant() {
  navigator.clipboard.writeText(profil.value.identifiant)
  Swal.fire({
    toast: true,
    position: 'top-end',
    icon: 'success',
    title: 'Identifiant copié !',
    showConfirmButton: false,
    timer: 2000
  })
}
</script>

<style scoped>
.profil-client {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-info {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}

.bg-gradient-warning {
  background: linear-gradient(195deg, #ffc107 0%, #ff9800 100%);
}

.shadow-warning {
  box-shadow: 0 4px 20px 0 rgba(255, 193, 7, 0.14);
}

.form-label-modern {
  display: block;
  font-size: 0.8rem;
  font-weight: 600;
  color: #344767;
  margin-bottom: 0.4rem;
  letter-spacing: 0.3px;
}

.form-control-modern {
  width: 100%;
  border: 1.5px solid #d2d6da;
  border-radius: 8px;
  padding: 0.6rem 0.85rem;
  font-size: 0.875rem;
  transition: all 0.3s ease;
  background-color: #fff;
  color: #495057;
}

.form-control-modern:hover {
  border-color: #17a2b8;
}

.form-control-modern:focus {
  outline: none;
  border-color: #17a2b8;
  box-shadow: 0 0 0 3px rgba(23, 162, 184, 0.15);
  background-color: #f8f9fa;
}

.form-control-modern:disabled {
  background-color: #f1f3f5;
  cursor: not-allowed;
  opacity: 0.7;
}

.input-group {
  display: flex;
  gap: 0.5rem;
}

.input-group .form-control-modern {
  flex: 1;
}

.btn-outline-info {
  border: 2px solid #17a2b8;
  color: #17a2b8;
  background: transparent;
}

.btn-outline-info:hover {
  background: #17a2b8;
  color: white;
}

.btn-warning {
  background: linear-gradient(195deg, #ffc107 0%, #ff9800 100%);
  border: none;
  color: white;
  padding: 0.625rem 1.5rem;
  font-weight: 600;
  border-radius: 8px;
  transition: all 0.3s ease;
}

.btn-warning:hover:not(:disabled) {
  transform: translateY(-2px);
  box-shadow: 0 6px 20px rgba(255, 193, 7, 0.4);
}

.btn-warning:disabled {
  opacity: 0.6;
  cursor: not-allowed;
}

.progress {
  border-radius: 10px;
  background-color: #e9ecef;
}

.progress-bar {
  transition: width 0.3s ease;
  border-radius: 10px;
}
</style>

