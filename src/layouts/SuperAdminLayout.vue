<template>
  <div class="superadmin-layout">
    <!-- Sidebar -->
    <aside class="sidenav navbar navbar-vertical navbar-expand-xs border-0 border-radius-xl my-3 fixed-start ms-3 bg-white" id="sidenav-main">
      <div class="sidenav-header">
        <i class="fas fa-times p-3 cursor-pointer text-secondary opacity-5 position-absolute end-0 top-0 d-none d-xl-none" aria-hidden="true" id="iconSidenav"></i>
        <router-link to="/superadmin/societes" class="navbar-brand m-0 d-flex align-items-center justify-content-center">
          <img src="/assets/img/logomombongo.png" class="navbar-brand-img" alt="Mombongo Logo" style="max-height: 100px; width: auto;">
        </router-link>
      </div>
      <hr class="horizontal dark mt-0">
      <div class="collapse navbar-collapse w-auto" id="sidenav-collapse-main">
        <ul class="navbar-nav">
          <li class="nav-item">
            <router-link to="/superadmin/dashboard" class="nav-link" :class="{ active: $route.path === '/superadmin/dashboard' }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">admin_panel_settings</i>
              </div>
              <span class="nav-link-text ms-1">Dashboard</span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/superadmin/societes" class="nav-link" :class="{ active: $route.path === '/superadmin/societes' }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">business</i>
              </div>
              <span class="nav-link-text ms-1 d-flex align-items-center justify-content-between flex-grow-1">
                <span>Sociétés</span>
                <span v-if="stats.societes > 0" class="badge badge-sm bg-gradient-info ms-auto">{{ stats.societes }}</span>
              </span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/superadmin/sites" class="nav-link" :class="{ active: $route.path === '/superadmin/sites' }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">location_on</i>
              </div>
              <span class="nav-link-text ms-1 d-flex align-items-center justify-content-between flex-grow-1">
                <span>Sites</span>
                <span v-if="stats.sites > 0" class="badge badge-sm bg-gradient-success ms-auto">{{ stats.sites }}</span>
              </span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/superadmin/abonnements" class="nav-link" :class="{ active: $route.path === '/superadmin/abonnements' }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">subscriptions</i>
              </div>
              <span class="nav-link-text ms-1 d-flex align-items-center justify-content-between flex-grow-1">
                <span>Abonnements</span>
                <span v-if="stats.abonnements > 0" class="badge badge-sm bg-gradient-warning ms-auto">{{ stats.abonnements }}</span>
              </span>
            </router-link>
          </li>
          <li class="nav-item">
            <router-link to="/superadmin/statistiques" class="nav-link" :class="{ active: $route.path === '/superadmin/statistiques' }">
              <div class="icon icon-shape icon-sm shadow border-radius-md bg-white text-center me-2 d-flex align-items-center justify-content-center">
                <i class="material-symbols-rounded opacity-10">analytics</i>
              </div>
              <span class="nav-link-text ms-1">Statistiques</span>
            </router-link>
          </li>
        </ul>
      </div>
    </aside>

    <!-- Main content -->
    <main class="main-content position-relative max-height-vh-100 h-100">
      <!-- Navbar -->
      <nav class="navbar navbar-main navbar-expand-lg px-0 mx-4 shadow-none border-radius-xl" id="navbarBlur" navbar-scroll="true">
        <div class="container-fluid py-1 px-3">
          <nav aria-label="breadcrumb">
            <ol class="breadcrumb bg-transparent mb-0 pb-0 pt-1 px-0 me-sm-6 me-5">
              <li class="breadcrumb-item text-sm"><a class="opacity-5 text-dark" href="javascript:;">Super-Admin</a></li>
              <li class="breadcrumb-item text-sm text-dark active" aria-current="page">{{ currentPageName }}</li>
            </ol>
          </nav>
          <div class="collapse navbar-collapse mt-sm-0 mt-2 me-md-0 me-sm-4" id="navbar">
            <div class="ms-md-auto pe-md-3 d-flex align-items-center">
              <div class="input-group input-group-outline">
                <label class="form-label">Rechercher...</label>
                <input type="text" class="form-control">
              </div>
            </div>
            <ul class="navbar-nav justify-content-end">
              <li class="nav-item d-flex align-items-center">
                <router-link to="/profil" class="nav-link text-body font-weight-bold px-0">
                  <i class="fa fa-user me-sm-1"></i>
                  <span class="d-sm-inline d-none">{{ user?.nomComplet || 'Super-Admin' }}</span>
                </router-link>
              </li>
              <li class="nav-item d-flex align-items-center ps-3">
                <a href="#" @click.prevent="handleLogout" class="nav-link text-body font-weight-bold px-0">
                  <i class="material-symbols-rounded">logout</i>
                </a>
              </li>
              <li class="nav-item d-xl-none ps-3 d-flex align-items-center">
                <a href="#" class="nav-link text-body p-0" id="iconNavbarSidenav">
                  <div class="sidenav-toggler-inner">
                    <i class="sidenav-toggler-line"></i>
                    <i class="sidenav-toggler-line"></i>
                    <i class="sidenav-toggler-line"></i>
                  </div>
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <!-- Page content -->
      <div class="container-fluid py-4">
        <router-view />
      </div>

      <!-- Footer -->
      <Footer />
    </main>
  </div>
</template>

<script setup>
import { computed, onMounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { useAuthStore } from '@/store/auth'
import { useStats } from '@/composables/useStats'
import Footer from '@/components/Footer.vue'
import Swal from 'sweetalert2'

const route = useRoute()
const router = useRouter()
const authStore = useAuthStore()
const user = computed(() => authStore.user)

// Statistiques dynamiques (état global partagé)
const { stats, chargerStatistiques } = useStats()

const currentPageName = computed(() => {
  const path = route.path
  if (path.includes('/dashboard')) return 'Dashboard'
  if (path.includes('/societes')) return 'Sociétés'
  if (path.includes('/sites')) return 'Sites'
  if (path.includes('/abonnements')) return 'Abonnements'
  if (path.includes('/statistiques')) return 'Statistiques'
  return 'Super-Admin'
})

// Charger les statistiques au montage du composant
onMounted(async () => {
  await chargerStatistiques()
})

// Recharger les statistiques quand on change de page
watch(() => route.path, async (newPath) => {
  // Recharger les stats après certaines actions
  if (newPath.includes('/superadmin')) {
    await chargerStatistiques()
  }
})


async function handleLogout() {
  try {
    const result = await Swal.fire({
      title: 'Déconnexion',
      text: 'Êtes-vous sûr de vouloir vous déconnecter ?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#dc3545',
      cancelButtonColor: '#6c757d',
      confirmButtonText: 'Oui, se déconnecter',
      cancelButtonText: 'Annuler'
    })

    if (result.isConfirmed) {
      await authStore.logout()
      await Swal.fire({
        title: 'Déconnecté',
        text: 'Vous avez été déconnecté avec succès',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false
      })
      router.push('/login')
    }
  } catch (error) {
    console.error('Erreur lors de la déconnexion:', error)
    Swal.fire({
      title: 'Erreur',
      text: 'Une erreur est survenue lors de la déconnexion',
      icon: 'error'
    })
  }
}
</script>

<style scoped>
.superadmin-layout {
  min-height: 100vh;
  background-color: #f0f2f5;
}

.sidenav {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
  color: white;
}

.sidenav .navbar-brand {
  color: white;
  padding: 1.5rem 1rem;
  display: flex;
  align-items: center;
  justify-content: center;
  text-decoration: none;
  width: 100%;
}

.sidenav .navbar-brand:hover {
  opacity: 0.9;
  transform: scale(1.05);
  transition: all 0.3s ease;
}

.navbar-brand-img {
  max-height: 100px;
  width: auto;
  object-fit: contain;
  filter: brightness(0) invert(1);
}

.sidenav .nav-link {
  color: rgba(255, 255, 255, 0.8);
}

.sidenav .nav-link:hover,
.sidenav .nav-link.active {
  color: white;
  background-color: rgba(255, 255, 255, 0.1);
}

.sidenav .icon-shape {
  background-color: rgba(255, 255, 255, 0.1);
}

.main-content {
  margin-left: 240px;
  padding: 1rem;
  min-height: 100vh;
}

/* Styles pour les badges de statistiques dans la sidebar */
.nav-link-text {
  width: 100%;
}

.nav-link-text .badge {
  font-size: 0.65rem;
  padding: 0.25rem 0.5rem;
  border-radius: 0.5rem;
  font-weight: 700;
  min-width: 28px;
  text-align: center;
  transition: all 0.3s ease;
}

.nav-link:hover .badge {
  transform: scale(1.1);
}

.bg-gradient-info {
  background: linear-gradient(195deg, #17a2b8 0%, #138496 100%);
}

.bg-gradient-success {
  background: linear-gradient(195deg, #28a745 0%, #20873a 100%);
}

.bg-gradient-warning {
  background: linear-gradient(195deg, #ffc107 0%, #ff9800 100%);
}

@media (max-width: 1199.98px) {
  .main-content {
    margin-left: 0;
  }
}
</style>
