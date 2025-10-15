# 🔐 Guide d'Accès à l'Interface Super-Admin

## 🚀 **Étapes pour Accéder à la Page de Gestion des Sociétés**

### **1️⃣ Démarrer l'Application**

```bash
npm run dev
```

L'application sera disponible sur : **http://localhost:5173**

---

### **2️⃣ Se Connecter**

1. Accédez à : **http://localhost:5173/login**
2. Utilisez les identifiants de test :
   - **Login :** `bpk`
   - **Mot de passe :** `123456`

---

### **3️⃣ Accéder à l'Interface Super-Admin**

#### **Option A : Via le Bouton "Super-Admin"**

1. Une fois connecté, vous êtes redirigé vers le **Dashboard**
2. Cliquez sur le bouton **"Super-Admin"** (violet avec icône admin)
3. Vous accédez au **Dashboard Super-Admin**

#### **Option B : Via la Barre d'Adresse**

Entrez directement l'URL : **http://localhost:5173/superadmin/dashboard**

---

### **4️⃣ Accéder à la Gestion des Sociétés**

Une fois dans l'interface Super-Admin :

#### **Méthode 1 : Via la Sidebar (menu latéral)**
- Cliquez sur **"Sociétés"** dans le menu gauche

#### **Méthode 2 : Via l'URL directe**
- Allez sur : **http://localhost:5173/superadmin/societes**

---

## 📍 **Parcours Complet**

```
1. Login (/login)
   ↓
2. Dashboard (/dashboard)
   ↓
3. Clic sur "Super-Admin"
   ↓
4. Dashboard Super-Admin (/superadmin/dashboard)
   ↓
5. Clic sur "Sociétés" dans la sidebar
   ↓
6. Page Gestion des Sociétés (/superadmin/societes)
```

---

## 🎯 **Navigation dans le Super-Admin**

### **Menu Latéral (Sidebar) :**

1. **Dashboard** - `/superadmin/dashboard`
   - Statistiques globales
   - Métriques principales

2. **Sociétés** ⭐ - `/superadmin/societes`
   - **C'EST ICI !** Page de création/gestion des sociétés
   - Liste de toutes les sociétés
   - Créer nouvelle société
   - Modifier/Supprimer

3. **Abonnements** - `/superadmin/abonnements`
   - Gestion des abonnements
   - Types : Basic, Premium, Enterprise
   - Renouvellements

4. **Statistiques** - `/superadmin/statistiques`
   - Graphiques et métriques
   - Revenus et croissance

---

## 🛠️ **Mode Test Activé**

⚠️ **IMPORTANT :** Un mode test a été activé pour permettre l'accès aux pages Super-Admin même sans le rôle approprié.

### **Pourquoi ?**
L'API Mombongo actuelle retourne `idRole: "1"` (Admin de société) pour tous les utilisateurs, pas `"superadmin"`.

### **Ce qui a été modifié :**
```javascript
// Dans src/router/index.js
if (to.meta.requiresSuperAdmin) {
  // MODE TEST : Accès autorisé temporairement
  console.log('⚠️ MODE TEST: Accès Super-Admin autorisé temporairement')
}
```

### **En Production :**
Décommenter la vérification dans `src/router/index.js` :
```javascript
if (authStore.user?.role !== 'superadmin') {
  return next('/login')
}
```

---

## 🎨 **Identification Visuelle**

### **Super-Admin :**
- **Couleur :** Violet (#ab47bc)
- **Logo :** "Mombongo Admin"
- **Menu :** Dashboard, Sociétés, Abonnements, Statistiques

### **Société :**
- **Couleur :** Cyan (#17a2b8)
- **Logo :** Nom de la société
- **Menu :** Dashboard, Articles, Clients, Commandes, Paiements, Employés

---

## 🔑 **Identifiants de Test**

| Login | Mot de passe | Rôle (simulé) |
|-------|--------------|---------------|
| `bpk` | `123456` | Super-Admin (mode test) |

---

## ✅ **Checklist d'Accès**

- [ ] Serveur lancé (`npm run dev`)
- [ ] Connexion réussie avec `bpk` / `123456`
- [ ] Bouton "Super-Admin" visible sur le Dashboard
- [ ] Clic sur "Super-Admin" → Redirection OK
- [ ] Interface violette (Super-Admin) affichée
- [ ] Sidebar avec menu visible
- [ ] Clic sur "Sociétés" → Page chargée
- [ ] Bouton "Nouvelle Société" visible
- [ ] Modal s'ouvre au clic

---

## 🚨 **Résolution de Problèmes**

### **Problème : Redirection vers /login**
- ✅ **Solution :** Le mode test est activé, cela ne devrait plus arriver

### **Problème : Page 404**
- ✅ **Vérifiez l'URL :** `/superadmin/societes` (pas de "s" en trop)

### **Problème : Modal ne s'ouvre pas**
- ✅ **Vérifiez la console** pour les erreurs
- ✅ **Rechargez la page** (Ctrl+R)

### **Problème : Sidebar ne s'affiche pas**
- ✅ **Élargissez la fenêtre** (responsive)
- ✅ **Vérifiez le layout** SuperAdminLayout.vue

---

## 📞 **Support**

Si vous rencontrez des difficultés :
1. Vérifiez la console du navigateur (F12)
2. Vérifiez les logs du serveur Vite
3. Relancez le serveur : `Ctrl+C` puis `npm run dev`

---

**Version :** 1.0.0 (Mode Test)  
**Date :** Octobre 2024  
**Auteur :** Kansa Business


