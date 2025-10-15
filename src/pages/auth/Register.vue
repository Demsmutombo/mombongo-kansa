<template>
  <div class="page-header align-items-start min-vh-100">
    <span class="mask bg-gradient-dark opacity-6"></span>
    <div class="container my-auto">
      <div class="row">
        <div class="col-lg-5 col-md-8 col-12 mx-auto">
          <div class="card z-index-0 fadeIn3 fadeInBottom">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-info shadow-info border-radius-lg py-3 pe-1">
                <h4 class="text-white font-weight-bolder text-center mt-2 mb-0">
                  <i class="material-symbols-rounded me-2">person_add</i>
                  Inscription
                </h4>
                <p class="text-white text-center mb-2 opacity-8">Créer un compte</p>
              </div>
            </div>
            <div class="card-body">
              <form role="form" class="text-start" @submit.prevent="handleRegister">
                <!-- Alert -->
                <div v-if="errorMessage" class="alert alert-danger alert-dismissible fade show" role="alert">
                  <i class="fas fa-times-circle me-2"></i>
                  {{ errorMessage }}
                  <button type="button" class="btn-close" @click="errorMessage = ''"></button>
                </div>

                <!-- Nom de la société -->
                <div class="input-group input-group-outline mb-3">
                  <label class="form-label">Nom de la société</label>
                  <input 
                    v-model="form.nom_societe" 
                    type="text" 
                    class="form-control" 
                    required
                  />
                </div>

                <!-- Nom et Prénom -->
                <div class="row">
                  <div class="col-md-6">
                    <div class="input-group input-group-outline mb-3">
                      <label class="form-label">Prénom</label>
                      <input 
                        v-model="form.prenom" 
                        type="text" 
                        class="form-control" 
                        required
                      />
                    </div>
                  </div>
                  <div class="col-md-6">
                    <div class="input-group input-group-outline mb-3">
                      <label class="form-label">Nom</label>
                      <input 
                        v-model="form.nom" 
                        type="text" 
                        class="form-control" 
                        required
                      />
                    </div>
                  </div>
                </div>

                <!-- Email -->
                <div class="input-group input-group-outline mb-3">
                  <label class="form-label">Email</label>
                  <input 
                    v-model="form.email" 
                    type="email" 
                    class="form-control" 
                    required
                  />
                </div>

                <!-- Téléphone -->
                <div class="input-group input-group-outline mb-3">
                  <label class="form-label">Téléphone</label>
                  <input 
                    v-model="form.telephone" 
                    type="tel" 
                    class="form-control"
                  />
                </div>

                <!-- Password -->
                <div class="input-group input-group-outline mb-3">
                  <label class="form-label">Mot de passe</label>
                  <input 
                    v-model="form.password" 
                    type="password" 
                    class="form-control" 
                    required
                    minlength="8"
                  />
                </div>

                <!-- Password confirmation -->
                <div class="input-group input-group-outline mb-3">
                  <label class="form-label">Confirmer le mot de passe</label>
                  <input 
                    v-model="form.password_confirmation" 
                    type="password" 
                    class="form-control" 
                    required
                  />
                </div>

                <!-- Terms -->
                <div class="form-check form-check-info text-start ps-0">
                  <input 
                    v-model="form.accept_terms" 
                    class="form-check-input" 
                    type="checkbox" 
                    id="flexCheckDefault" 
                    required
                  />
                  <label class="form-check-label" for="flexCheckDefault">
                    J'accepte les 
                    <a href="#" class="text-dark font-weight-bolder">Conditions d'utilisation</a>
                  </label>
                </div>

                <!-- Submit button -->
                <div class="text-center">
                  <button 
                    type="submit" 
                    class="btn bg-gradient-info w-100 my-4 mb-2"
                    :disabled="loading || !isFormValid"
                  >
                    <span v-if="loading">
                      <i class="material-symbols-rounded me-2">progress_activity</i>
                      Inscription...
                    </span>
                    <span v-else>
                      <i class="material-symbols-rounded me-2">person_add</i>
                      Créer mon compte
                    </span>
                  </button>
                </div>

                <!-- Login link -->
                <p class="mt-4 text-sm text-center">
                  Vous avez déjà un compte?
                  <router-link to="/login" class="text-info text-gradient font-weight-bold">
                    Se connecter
                  </router-link>
                </p>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'

const router = useRouter()
const authStore = useAuthStore()

const loading = ref(false)
const errorMessage = ref('')

const form = ref({
  nom_societe: '',
  prenom: '',
  nom: '',
  email: '',
  telephone: '',
  password: '',
  password_confirmation: '',
  accept_terms: false
})

const isFormValid = computed(() => {
  return form.value.password === form.value.password_confirmation &&
    form.value.password.length >= 8 &&
    form.value.accept_terms
})

async function handleRegister() {
  if (!isFormValid.value) {
    errorMessage.value = 'Veuillez vérifier les informations saisies'
    return
  }

  loading.value = true
  errorMessage.value = ''

  try {
    await authStore.register(form.value)
    router.push('/login?registered=true')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || 'Une erreur est survenue lors de l\'inscription'
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.page-header {
  background-image: url('/assets/img/bg-sign-up-cover.jpeg');
  background-size: cover;
  background-position: top;
}

.mask {
  position: absolute;
  background-size: cover;
  background-position: center center;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  opacity: 0.8;
}
</style>

