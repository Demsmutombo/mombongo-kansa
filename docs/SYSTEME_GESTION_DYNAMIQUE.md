# 🚀 Système de Gestion Dynamique des Activités

## 📋 Vue d'ensemble

Le système de gestion dynamique des activités permet de suivre en temps réel toutes les métriques importantes de votre société : articles, clients, commandes et paiements.

## 🏗️ Architecture

### 1. **Composant StatsCard** (`src/components/StatsCard.vue`)
- **Rôle** : Composant réutilisable pour afficher les statistiques
- **Fonctionnalités** :
  - Affichage de valeurs avec formatage (nombre, devise, pourcentage)
  - Indicateurs de tendance avec couleurs
  - Icônes personnalisables
  - Animations au survol

```vue
<StatsCard 
  label="Articles"
  :value="totalArticles"
  icon="inventory"
  color="primary"
  :show-footer="true"
  :trend="{ value: 15, positive: true }"
  description="Total des articles enregistrés"
/>
```

### 2. **Store Statistiques** (`src/store/statistiques.js`)
- **Rôle** : Gestion centralisée de toutes les statistiques
- **Fonctionnalités** :
  - Calcul automatique des métriques
  - Tendances comparatives (mois actuel vs précédent)
  - Activités du jour
  - Statistiques détaillées par catégorie
  - Actualisation automatique

```javascript
// Utilisation
const statistiquesStore = useStatistiquesStore()

// Accès aux données
statistiquesStore.totalArticles
statistiquesStore.montantTotalPaiements
statistiquesStore.activitesDuJour
statistiquesStore.tendances
```

### 3. **Composant ActivityChart** (`src/components/ActivityChart.vue`)
- **Rôle** : Graphiques interactifs pour visualiser les données
- **Types supportés** :
  - Graphique linéaire (évolution dans le temps)
  - Graphique en barres (comparaisons)
  - Graphique en donut (répartition)

```vue
<ActivityChart
  title="Évolution des Activités"
  icon="trending_up"
  :data="chartData"
  type="line"
  :height="350"
/>
```

### 4. **Système d'Auto-Refresh** (`src/composables/useAutoRefresh.js`)
- **Rôle** : Actualisation automatique des données
- **Fonctionnalités** :
  - Intervalle configurable (défaut: 30 secondes)
  - Gestion des erreurs
  - Contrôle start/stop
  - Nettoyage automatique

```javascript
const { isActive, start, stop, lastRefresh } = useAutoRefresh(
  refreshCallback, 
  30000 // 30 secondes
)
```

## 📊 Métriques Disponibles

### **Statistiques Principales**
- **Articles** : Total, actifs, en stock, rupture de stock
- **Clients** : Total, actifs, nouveaux aujourd'hui
- **Commandes** : Total, en attente, confirmées, livrées, annulées
- **Paiements** : Total, payés, en attente, montant total

### **Activités du Jour**
- Nouveaux articles créés
- Nouveaux clients enregistrés
- Nouvelles commandes
- Nouveaux paiements

### **Tendances**
- Comparaison mois actuel vs précédent
- Indicateurs visuels (flèches, couleurs)
- Pourcentages de variation

## 🎨 Interface Utilisateur

### **Dashboard Principal**
```
┌─────────────────────────────────────────────────────────┐
│  🏢 Tableau de Bord - Société XYZ    [🔄 Auto] [🔄 MAJ] │
├─────────────────────────────────────────────────────────┤
│  📊 Statistiques Principales                           │
│  ┌─────────┐ ┌─────────┐ ┌─────────┐ ┌─────────┐        │
│  │Articles │ │ Clients │ │Commandes│ │Paiements│        │
│  │   245   │ │   89    │ │   567   │ │ 4,567€ │        │
│  │  ↗️ +15%│ │  ↗️ +8% │ │  ↗️ +23%│ │  ↗️ +12%│        │
│  └─────────┘ └─────────┘ └─────────┘ └─────────┘        │
├─────────────────────────────────────────────────────────┤
│  📈 Graphiques d'Activité                              │
│  ┌─────────────────────────┐ ┌─────────────────────┐   │
│  │    Évolution (7j)       │ │  Répartition Paiements│   │
│  │  📈 Graphique linéaire  │ │  🍩 Graphique donut │   │
│  └─────────────────────────┘ └─────────────────────┘   │
├─────────────────────────────────────────────────────────┤
│  📋 Détails par Catégorie                              │
│  ┌─────────────────┐ ┌─────────────────┐               │
│  │  📦 Articles    │ │  💰 Paiements   │               │
│  │  Total: 245     │ │  Total: 156     │               │
│  │  Actifs: 198    │ │  Payés: 142     │               │
│  │  En stock: 156  │ │  En attente: 14 │               │
│  │  Rupture: 42    │ │  Montant: 4,567€│               │
│  └─────────────────┘ └─────────────────┘               │
└─────────────────────────────────────────────────────────┘
```

## ⚙️ Configuration

### **Actualisation Automatique**
```javascript
// Activer/désactiver
statistiquesStore.autoRefresh = true

// Changer l'intervalle (en millisecondes)
statistiquesStore.setRefreshInterval(60000) // 1 minute

// Démarrer/arrêter manuellement
statistiquesStore.startAutoRefresh()
statistiquesStore.stopAutoRefresh()
```

### **Formatage des Données**
```javascript
// Montants
statistiquesStore.formatMontant(1234.56) // "1 234,56 €"

// Nombres
statistiquesStore.formatNombre(1234) // "1 234"
```

## 🔄 Cycle de Vie des Données

### **1. Chargement Initial**
```javascript
onMounted(async () => {
  // Charger toutes les données
  await statistiquesStore.refreshAllData()
  
  // Démarrer l'auto-refresh si activé
  if (statistiquesStore.autoRefresh) {
    startAutoRefresh()
  }
})
```

### **2. Actualisation Automatique**
```javascript
// Toutes les 30 secondes (configurable)
setInterval(() => {
  statistiquesStore.refreshAllData()
}, 30000)
```

### **3. Mise à Jour des Graphiques**
```javascript
// Les graphiques se mettent à jour automatiquement
// quand les données changent
watch(() => statistiquesStore.data, () => {
  updateChart()
}, { deep: true })
```

## 🎯 Utilisation Pratique

### **Pour les Super-Administrateurs**
- Vue globale de toutes les sociétés
- Métriques consolidées
- Tendances globales
- Alertes de performance

### **Pour les Sociétés**
- Vue détaillée de leurs propres données
- Statistiques en temps réel
- Graphiques d'évolution
- Alertes personnalisées

## 🚨 Gestion des Erreurs

### **Erreurs de Réseau**
```javascript
try {
  await statistiquesStore.refreshAllData()
} catch (error) {
  // Affichage d'une notification d'erreur
  showNotification('error', 'Erreur de connexion', error.message)
}
```

### **Données Manquantes**
```javascript
// Valeurs par défaut
const totalArticles = computed(() => 
  statistiquesStore.totalArticles || 0
)
```

## 📱 Responsive Design

- **Desktop** : 4 colonnes de statistiques
- **Tablet** : 2 colonnes de statistiques  
- **Mobile** : 1 colonne de statistiques
- **Graphiques** : Adaptation automatique de la taille

## 🔧 Personnalisation

### **Couleurs des Cartes**
```vue
<StatsCard 
  color="primary"    <!-- primary, secondary, success, info, warning, danger, dark -->
  icon="inventory"
  label="Articles"
/>
```

### **Types de Graphiques**
```vue
<ActivityChart 
  type="line"        <!-- line, bar, doughnut -->
  :data="chartData"
/>
```

## 🚀 Performance

### **Optimisations**
- **Lazy Loading** : Chargement des données à la demande
- **Debouncing** : Éviter les appels API trop fréquents
- **Cache** : Mise en cache des données calculées
- **Virtual Scrolling** : Pour les grandes listes

### **Métriques de Performance**
- Temps de chargement initial : < 2s
- Actualisation automatique : < 500ms
- Rendu des graphiques : < 1s
- Mémoire utilisée : < 50MB

## 🔮 Évolutions Futures

### **Fonctionnalités Prévues**
- **Export PDF/Excel** des statistiques
- **Alertes personnalisées** par email/SMS
- **Comparaisons** entre sociétés
- **Prédictions** basées sur l'IA
- **Intégrations** avec des outils externes

### **Améliorations Techniques**
- **WebSocket** pour les mises à jour temps réel
- **Service Worker** pour le cache offline
- **PWA** pour l'utilisation mobile
- **Tests automatisés** complets

---

## 📞 Support

Pour toute question ou problème avec le système de gestion dynamique :

1. **Vérifiez les logs** dans la console du navigateur
2. **Testez la connexion** à l'API
3. **Actualisez manuellement** les données
4. **Contactez l'équipe technique** si le problème persiste

---

*Système développé avec ❤️ pour Mombongo Platform*
