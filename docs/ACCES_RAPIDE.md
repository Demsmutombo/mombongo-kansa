# 🚀 Accès Rapide - Mombongo Platform

## ✅ **Le serveur est lancé !**

### 🌐 **URL de l'application :**
```
http://localhost:3002
```

---

## 🔐 **Étapes pour Accéder à la Gestion des Sociétés**

### **1️⃣ Connexion**
1. Ouvrez votre navigateur
2. Allez sur : **http://localhost:3002**
3. Vous serez redirigé vers la page de connexion
4. Entrez les identifiants :
   - **Login :** `bpk`
   - **Mot de passe :** `123456`
5. Cliquez sur **"Se connecter"**

### **2️⃣ Dashboard Utilisateur**
Après connexion, vous arrivez sur le **Dashboard** avec 3 boutons :
- 🟣 **Super-Admin** ← Cliquez ici !
- 🔵 **Mon Profil**
- 🔴 **Déconnexion**

### **3️⃣ Interface Super-Admin**
Après avoir cliqué sur "Super-Admin" :
- Vous voyez une **sidebar violette** à gauche
- Menu disponible :
  - 📊 Dashboard
  - 🏢 **Sociétés** ← Cliquez ici !
  - 💳 Abonnements
  - 📈 Statistiques

### **4️⃣ Page Gestion des Sociétés** ⭐
Vous êtes maintenant sur la page de gestion !
- **URL :** `http://localhost:3002/superadmin/societes`
- Bouton **"+ Nouvelle Société"** en haut à droite
- Table avec liste des sociétés
- Actions : Modifier / Supprimer

---

## 🎯 **Raccourcis Directs**

Une fois connecté, vous pouvez accéder directement via ces URLs :

| Page | URL |
|------|-----|
| Dashboard | `http://localhost:3002/dashboard` |
| Mon Profil | `http://localhost:3002/profil` |
| Super-Admin Dashboard | `http://localhost:3002/superadmin/dashboard` |
| **⭐ Gestion Sociétés** | `http://localhost:3002/superadmin/societes` |
| Abonnements | `http://localhost:3002/superadmin/abonnements` |
| Statistiques | `http://localhost:3002/superadmin/statistiques` |

---

## 🆘 **Problèmes Courants**

### ❌ "ERR_CONNECTION_REFUSED"
**Solution :** Le serveur n'est pas lancé
```bash
npm run dev
```

### ❌ "Page non trouvée (404)"
**Solution :** Vérifiez l'URL, elle doit être :
```
http://localhost:3002/superadmin/societes
```

### ❌ "Redirection vers /login après connexion"
**Solution :** Vérifiez que vous êtes bien connecté
- Regardez la console du navigateur (F12)
- Vérifiez le localStorage (onglet Application)

### ❌ "Modal ne s'ouvre pas"
**Solution :** 
- Rechargez la page (Ctrl+R ou F5)
- Vérifiez la console pour les erreurs

---

## 🎨 **Identification Visuelle**

### **Vous êtes sur la bonne page si vous voyez :**
- ✅ Sidebar **violette** à gauche
- ✅ Logo "Mombongo Admin" en haut
- ✅ Titre "Gestion des Sociétés" avec fond violet
- ✅ Bouton **"+ Nouvelle Société"** en haut à droite
- ✅ Table avec colonnes : Société, Abonnement, Statut, Utilisateurs, Actions

---

## 📝 **Créer une Société**

1. Cliquez sur **"+ Nouvelle Société"**
2. Un grand modal (XL) s'ouvre
3. Remplissez les champs :
   - **Obligatoires (*)** : Nom, Email
   - **Optionnels** : Téléphone, Site Web, Logo, Adresse
   - **Abonnement** : Choisir le type
   - **Statut** : Cocher "Société active"
4. Cliquez sur **"Créer"**
5. Message de succès ✅
6. La société apparaît dans la liste

---

## 🔄 **Redémarrer le Serveur**

Si vous avez des problèmes :
1. Arrêtez le serveur : **Ctrl+C** dans le terminal
2. Relancez : **npm run dev**
3. Attendez le message : `Local: http://localhost:3002/`
4. Rechargez la page dans le navigateur

---

## 📞 **Identifiants de Test**

| Champ | Valeur |
|-------|--------|
| Login | `bpk` |
| Mot de passe | `123456` |

---

**🎉 Vous êtes prêt ! Allez sur http://localhost:3002 et commencez !**


