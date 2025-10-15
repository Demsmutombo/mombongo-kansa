<template>
  <div class="superadmin-dashboard">
    <div class="container-fluid py-4">
      <div class="row">
        <div class="col-12">
          <div class="card my-4">
            <div class="card-header p-0 position-relative mt-n4 mx-3 z-index-2">
              <div class="bg-gradient-primary shadow-primary border-radius-lg pt-4 pb-3">
                <h6 class="text-white text-capitalize ps-3">
                  Tableau de Bord Super-Admin
                </h6>
              </div>
            </div>
            <div class="card-body px-0 pb-2">
              <div class="p-4">
                <h5 class="mb-3">Bienvenue dans l'espace Super-Admin</h5>
                <p class="text-muted">Gérez les sociétés, les abonnements et les statistiques globales.</p>
                
                <!-- Statistiques globales -->
                <div class="row mt-4">
                  <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                    <div class="card">
                      <div class="card-header p-3 pt-2">
                        <div class="icon icon-lg icon-shape bg-gradient-dark shadow-dark text-center border-radius-xl mt-n4 position-absolute">
                          <i class="material-symbols-rounded opacity-10">business</i>
                        </div>
                        <div class="text-end pt-1">
                          <p class="text-sm mb-0 text-capitalize">Sociétés Totales</p>
                          <h4 class="mb-0">0</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                    <div class="card">
                      <div class="card-header p-3 pt-2">
                        <div class="icon icon-lg icon-shape bg-gradient-info shadow-info text-center border-radius-xl mt-n4 position-absolute">
                          <i class="material-symbols-rounded opacity-10">group</i>
                        </div>
                        <div class="text-end pt-1">
                          <p class="text-sm mb-0 text-capitalize">Utilisateurs Actifs</p>
                          <h4 class="mb-0">0</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-3 col-sm-6 mb-xl-0 mb-4">
                    <div class="card">
                      <div class="card-header p-3 pt-2">
                        <div class="icon icon-lg icon-shape bg-gradient-success shadow-success text-center border-radius-xl mt-n4 position-absolute">
                          <i class="material-symbols-rounded opacity-10">trending_up</i>
                        </div>
                        <div class="text-end pt-1">
                          <p class="text-sm mb-0 text-capitalize">Revenus</p>
                          <h4 class="mb-0">0 €</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div class="col-xl-3 col-sm-6">
                    <div class="card">
                      <div class="card-header p-3 pt-2">
                        <div class="icon icon-lg icon-shape bg-gradient-warning shadow-warning text-center border-radius-xl mt-n4 position-absolute">
                          <i class="material-symbols-rounded opacity-10">subscriptions</i>
                        </div>
                        <div class="text-end pt-1">
                          <p class="text-sm mb-0 text-capitalize">Abonnements</p>
                          <h4 class="mb-0">0</h4>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'

const loading = ref(false)

onMounted(() => {
  console.log('🏢 Super-Admin Dashboard chargé')
})
</script>

<style scoped>
.superadmin-dashboard {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.bg-gradient-primary {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.shadow-primary {
  box-shadow: 0 4px 20px 0 rgba(23, 162, 184, 0.14);
}
</style>
