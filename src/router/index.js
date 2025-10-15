import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/store/auth'

// Layouts
const AuthLayout = () => import('@/layouts/AuthLayout.vue')
const SuperAdminLayout = () => import('@/layouts/SuperAdminLayout.vue')
const SocieteLayout = () => import('@/layouts/SocieteLayout.vue')

// Pages Auth
const Login = () => import('@/pages/auth/Login.vue')
const Register = () => import('@/pages/auth/Register.vue')

// Pages Utilisateur
const Profil = () => import('@/pages/Profil.vue')
const ProfilClient = () => import('@/pages/ProfilClient.vue')

// Pages Super-Admin
const SuperAdminDashboard = () => import('@/pages/superadmin/Dashboard.vue')
const SuperAdminSocietes = () => import('@/pages/superadmin/Societes.vue')
const SuperAdminSites = () => import('@/pages/superadmin/Sites.vue')
const SuperAdminAbonnements = () => import('@/pages/superadmin/Abonnements.vue')
const SuperAdminStatistiques = () => import('@/pages/superadmin/Statistiques.vue')

// Pages Société
const SocieteDashboard = () => import('@/pages/societe/Dashboard.vue')
const SocieteArticles = () => import('@/pages/societe/Articles.vue')
const SocieteClients = () => import('@/pages/societe/Clients.vue')
const SocieteCommandes = () => import('@/pages/societe/Commandes.vue')
const SocietePaiements = () => import('@/pages/societe/Paiements.vue')
const SocieteReservations = () => import('@/pages/societe/Reservations.vue')
const SocieteStocks = () => import('@/pages/societe/Stocks.vue')
const SocieteVentes = () => import('@/pages/societe/Ventes.vue')
const SocieteFactures = () => import('@/pages/societe/Factures.vue')
const SocieteEmployes = () => import('@/pages/societe/Employes.vue')

const routes = [
  {
    path: '/',
    redirect: '/login' // Redirection automatique vers login pour sécurité
  },
  // Routes d'authentification
  {
    path: '/',
    component: AuthLayout,
    meta: { requiresGuest: true },
    children: [
      {
        path: 'login',
        name: 'Login',
        component: Login
      },
      {
        path: 'register',
        name: 'Register',
        component: Register
      }
    ]
  },
  // Route Profil (accessible depuis tous les layouts)
  {
    path: '/profil',
    name: 'Profil',
    component: Profil,
    meta: { requiresAuth: true }
  },
  {
    path: '/profil-client',
    name: 'ProfilClient',
    component: ProfilClient,
    meta: { requiresAuth: true, requiresSociete: true }
  },
  // Routes Super-Admin
  {
    path: '/superadmin',
    component: SuperAdminLayout,
    meta: { requiresAuth: true, requiresSuperAdmin: true },
    children: [
      {
        path: 'dashboard',
        name: 'SuperAdminDashboard',
        component: SuperAdminDashboard
      },
      {
        path: 'societes',
        name: 'SuperAdminSocietes',
        component: SuperAdminSocietes
      },
      {
        path: 'sites',
        name: 'SuperAdminSites',
        component: SuperAdminSites
      },
      {
        path: 'abonnements',
        name: 'SuperAdminAbonnements',
        component: SuperAdminAbonnements
      },
      {
        path: 'statistiques',
        name: 'SuperAdminStatistiques',
        component: SuperAdminStatistiques
      }
    ]
  },
  // Routes Société
  {
    path: '/societe/:id',
    component: SocieteLayout,
    meta: { requiresAuth: true, requiresSociete: true },
    children: [
      {
        path: 'dashboard',
        name: 'SocieteDashboard',
        component: SocieteDashboard
      },
      {
        path: 'articles',
        name: 'SocieteArticles',
        component: SocieteArticles
      },
      {
        path: 'clients',
        name: 'SocieteClients',
        component: SocieteClients
      },
      {
        path: 'commandes',
        name: 'SocieteCommandes',
        component: SocieteCommandes
      },
      {
        path: 'paiements',
        name: 'SocietePaiements',
        component: SocietePaiements
      },
      {
        path: 'reservations',
        name: 'SocieteReservations',
        component: SocieteReservations
      },
      {
        path: 'stocks',
        name: 'SocieteStocks',
        component: SocieteStocks
      },
      {
        path: 'ventes',
        name: 'SocieteVentes',
        component: SocieteVentes
      },
      {
        path: 'factures',
        name: 'SocieteFactures',
        component: SocieteFactures
      },
      {
        path: 'employes',
        name: 'SocieteEmployes',
        component: SocieteEmployes
      }
    ]
  },
  // Route 404
  {
    path: '/:pathMatch(.*)*',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

// Guard de navigation pour la sécurité
router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  // Vérifier l'authentification si le token existe
  if (authStore.token && !authStore.user) {
    try {
      await authStore.checkAuth()
    } catch (error) {
      authStore.logout()
    }
  }

  // Pages nécessitant l'authentification
  if (to.meta.requiresAuth) {
    if (!authStore.isAuthenticated) {
      // Rediriger vers login si non authentifié
      return next({
        path: '/login',
        query: { redirect: to.fullPath }
      })
    }

    // Vérification des rôles spécifiques
    if (to.meta.requiresSuperAdmin) {
      // MODE TEST : Permettre l'accès temporaire aux pages Super-Admin
      // TODO: Activer cette vérification en production
      // if (authStore.user?.role !== 'superadmin') {
      //   return next('/login')
      // }
      console.log('⚠️ MODE TEST: Accès Super-Admin autorisé temporairement')
    }

    if (to.meta.requiresSociete) {
      if (authStore.user?.role === 'superadmin') {
        return next('/superadmin/dashboard')
      }
      // TODO: Vérifier que l'utilisateur appartient à la société
    }
  }

  // Pages réservées aux invités (login, register)
  if (to.meta.requiresGuest) {
    if (authStore.isAuthenticated) {
      // Redirection directe vers la page de gestion des sociétés (Super-Admin)
      return next('/superadmin/societes')
    }
  }

  next()
})

export default router