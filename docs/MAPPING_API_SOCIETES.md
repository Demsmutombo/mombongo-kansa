# 🔄 Mapping API Sociétés - Configuration

## ✅ **STRUCTURE API IDENTIFIÉE**

### **Endpoint**
```
GET https://mombongo.asdc-rdc.org/api/Societes
```

### **Structure Retournée**
```json
{
  "idSociete": "1",
  "nomSociete": "Lejecolia",
  "type": "Restaurant gastronomique & salle événementielle",
  "impot": "A9876543K",
  "rccm": "CD/KIN/RCCM/25-B-67890",
  "idNat": "01-25-N98765L",
  "email": "lejecolia243@gmail.com",
  "contact": "+243 123 456 789",
  "siteWeb": "https://www.lejecolia.com",
  "logo": "https://www.lejecolia.com/assets/logo.png",
  "province": "Kinshasa",
  "ville": "Kinshasa",
  "commune": "Gombe",
  "quartier": "Socimat",
  "avenue": "Sergent Moke",
  "numero": "4",
  "dateCreation": "2025-10-08T11:02:29.568",
  "dateLastModification": "2025-10-08T11:02:29.568",
  "statut": true
}
```

---

## 🔄 **MAPPING EFFECTUÉ**

### **API → Frontend**

| Champ API | Champ Frontend | Description |
|-----------|----------------|-------------|
| `idSociete` | `id` | Identifiant unique |
| `nomSociete` | `nom` | Nom de la société |
| `type` | `type` | Type d'activité |
| `email` | `email` | Email de contact |
| `contact` | `contact`, `telephone` | Téléphone |
| `siteWeb` | `siteWeb` | Site internet |
| `logo` | `logo` | URL du logo |
| `impot` | `impot` | Numéro d'impôt |
| `rccm` | `rccm` | Registre de commerce |
| `idNat` | `idNat` | ID National |
| `province` | `province` | Province |
| `ville` | `ville` | Ville |
| `commune` | `commune` | Commune |
| `quartier` | `quartier` | Quartier |
| `avenue` | `avenue` | Avenue |
| `numero` | `numero` | Numéro |
| `statut` (boolean) | `statut` ('active'/'inactive') | Statut |
| `dateCreation` | `dateCreation` | Date de création |
| `dateLastModification` | `dateModification` | Dernière modification |

---

## 📝 **MODIFICATIONS EFFECTUÉES**

### **1. Store (`src/store/societe.js`)**

**Mapping automatique des données :**
```javascript
societesData = societesData.map(societe => ({
  id: societe.idSociete,
  nom: societe.nomSociete,
  type: societe.type,
  email: societe.email,
  contact: societe.contact,
  telephone: societe.contact,
  siteWeb: societe.siteWeb,
  logo: societe.logo,
  impot: societe.impot,
  rccm: societe.rccm,
  idNat: societe.idNat,
  province: societe.province,
  ville: societe.ville,
  commune: societe.commune,
  quartier: societe.quartier,
  avenue: societe.avenue,
  numero: societe.numero,
  adresse: `${societe.avenue} ${societe.numero}, ${societe.quartier}, ${societe.commune}, ${societe.ville}`,
  statut: societe.statut ? 'active' : 'inactive',
  dateCreation: societe.dateCreation,
  dateModification: societe.dateLastModification
}))
```

---

### **2. Formulaire (`src/pages/superadmin/Societes.vue`)**

**Champs ajoutés :**
- ✅ Type d'activité (obligatoire)
- ✅ N° IMPOT
- ✅ RCCM
- ✅ ID National
- ✅ Commune
- ✅ Quartier
- ✅ Avenue
- ✅ Numéro

**Champs supprimés :**
- ❌ Section Abonnement (pas dans la table Societes)
- ❌ Couleur thème (pas dans l'API)
- ❌ Pays (pas dans l'API)

---

### **3. Envoi à l'API (POST/PUT)**

**Structure envoyée :**
```javascript
{
  nomSociete: "Nom de la société",
  type: "Restaurant",
  email: "contact@societe.com",
  contact: "+243 XXX XXX XXX",
  siteWeb: "https://societe.com",
  logo: "https://url-logo.png",
  impot: "A1234567K",
  rccm: "CD/KIN/RCCM/XX-X-XXXXX",
  idNat: "01-XX-NXXXXXL",
  province: "Kinshasa",
  ville: "Kinshasa",
  commune: "Gombe",
  quartier: "Socimat",
  avenue: "Sergent Moke",
  numero: "4",
  statut: true
}
```

---

## 🎯 **RÉSULTAT**

### **Affichage dans le Tableau**

Les sociétés de votre BDD s'afficheront avec :
- ✅ Logo (si disponible)
- ✅ Nom de la société
- ✅ Email
- ✅ Type d'activité
- ✅ Statut (Actif/Inactif)
- ✅ Adresse complète

---

## 🚀 **PROCHAINES ÉTAPES**

### **1. Tester le Chargement**

Rechargez la page et vérifiez la console :
```
🏢 Récupération de toutes les sociétés depuis l'API
📊 Données brutes API: [...]
✅ Sociétés mappées: [...]
📊 Nombre de sociétés: X
```

### **2. Vérifier l'Affichage**

Les sociétés réelles de votre BDD devraient s'afficher !

### **3. Tester la Création**

Cliquez sur "Nouvelle Société" et remplissez le formulaire avec les nouveaux champs.

---

## 🔍 **NOTES IMPORTANTES**

### **Champs Calculés**

**Abonnement :**
- Actuellement défini sur "premium" par défaut
- TODO: Créer une table `Abonnements` liée aux sociétés

**Nombre d'Utilisateurs :**
- Actuellement à 0
- TODO: Compter les utilisateurs par `idSociete`

---

## 📊 **RELATION SOCIÉTÉS ↔️ SITES**

D'après l'API, il y a aussi une table **Sites** :
```json
{
  "idSite": "1",
  "nomSite": "KAMUL-INTER",
  "idSociete": "2",  ← Lien avec la société
  ...
}
```

**Relation :**
- Une **Société** peut avoir plusieurs **Sites**
- Les **Utilisateurs** sont liés à un **Site** (`idSite`)

---

## ✅ **CONFIGURATION TERMINÉE**

Le code est maintenant adapté à la structure réelle de votre API !

**🔄 Rechargez la page pour voir vos vraies sociétés !**

Si l'API est accessible, vous verrez "Lejecolia" et les autres sociétés de votre BDD ! 🎉


