# 🚀 Démarrage du Proxy CORS - Instructions

## 📋 **ÉTAPES À SUIVRE**

### **Étape 1 : Installer les Dépendances**

Ouvrez le terminal PowerShell et exécutez :

```bash
npm install express cors node-fetch@2
```

Attendez que l'installation se termine (environ 30 secondes).

---

### **Étape 2 : Démarrer le Proxy**

Dans le même terminal :

```bash
npm run proxy
```

**Vous verrez :**
```
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
🚀 Serveur Proxy Mombongo démarré !
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
📡 Écoute sur: http://localhost:3100
🔄 Proxy vers: https://mombongo.asdc-rdc.org
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
```

**⚠️ LAISSEZ CE TERMINAL OUVERT !**

---

### **Étape 3 : Démarrer l'Application**

**Ouvrez un NOUVEAU terminal PowerShell** (ne fermez pas le premier !) :

```bash
npm run dev
```

**Vous verrez :**
```
➜  Local:   http://localhost:XXXX/
```

---

### **Étape 4 : Configurer l'Application**

Modifiez `src/api/axios.js` ligne 6 :

**Changez :**
```javascript
baseURL: import.meta.env.VITE_API_URL || '/api',
```

**En :**
```javascript
baseURL: import.meta.env.VITE_API_URL || 'http://localhost:3100',
```

Sauvegardez le fichier.

---

### **Étape 5 : Tester**

1. Ouvrez le navigateur sur l'URL Vite
2. Connectez-vous : `bpk` / `123456`
3. Cliquez sur "+ Nouvelle Société"
4. Remplissez le formulaire
5. Cliquez sur "Créer la Société"

**Résultat :**
- ✅ La société est créée dans votre BDD
- ✅ Elle apparaît dans le tableau
- ✅ Tout est synchronisé en temps réel !

---

## 🎯 **ARCHITECTURE**

```
Navigateur (localhost:3002)
    ↓
Proxy CORS (localhost:3100)  ← Contourne CORS
    ↓
API Mombongo (mombongo.asdc-rdc.org)
    ↓
Base de Données
```

---

## 📋 **RÉSUMÉ**

```bash
# Terminal 1 (Proxy CORS)
npm install express cors node-fetch@2
npm run proxy

# Terminal 2 (Application Vue)
npm run dev

# Puis modifier src/api/axios.js ligne 6
baseURL: 'http://localhost:3100'
```

---

## ✅ **RÉSULTAT**

Une fois configuré :
- ✅ Création dynamique dans la BDD
- ✅ Modification synchronisée
- ✅ Suppression en temps réel
- ✅ Pas de problème CORS

---

**Suivez ces étapes et tout fonctionnera ! 🚀**


