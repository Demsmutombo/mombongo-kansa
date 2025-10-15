# 🚀 Serveur Proxy Local - Solution Dynamique CORS

## ✅ **SOLUTION CRÉÉE**

Un **serveur proxy Node.js local** a été créé pour contourner le problème CORS du serveur backend.

---

## 🎯 **COMMENT ÇA FONCTIONNE**

```
Votre Application (localhost:3002)
    ↓
Proxy Local (localhost:3100)  ← Pas de CORS !
    ↓
API Mombongo (mombongo.asdc-rdc.org)
```

**Le proxy local :**
- ✅ Reçoit les requêtes de votre application
- ✅ Fait l'appel à l'API Mombongo
- ✅ Retourne les données à votre application
- ✅ **Pas de problème CORS** car c'est serveur-à-serveur !

---

## 🛠️ **INSTALLATION (Une seule fois)**

### **Étape 1 : Installer les Dépendances**

Dans le terminal PowerShell :

```bash
npm install express cors node-fetch@2
```

**Attendez que l'installation se termine.**

---

## 🚀 **DÉMARRAGE (À chaque fois)**

### **Vous devez lancer 2 serveurs :**

#### **Serveur 1 : Proxy (Terminal 1)**

```bash
npm run proxy
```

**Vous verrez :**
```
🚀 Serveur Proxy Mombongo démarré !
📡 Écoute sur: http://localhost:3100
🔄 Proxy vers: https://mombongo.asdc-rdc.org
✅ Contourne le problème CORS du serveur backend
```

**⚠️ NE FERMEZ PAS CE TERMINAL !**

---

#### **Serveur 2 : Application Vue (Terminal 2)**

**Ouvrez un NOUVEAU terminal PowerShell** :

```bash
npm run dev
```

**Vous verrez :**
```
VITE v5.4.20  ready in XXXX ms
➜  Local:   http://localhost:XXXX/
```

---

## 🎯 **UTILISATION**

1. **Les 2 serveurs doivent tourner** en parallèle
2. **Ouvrez votre navigateur** sur l'URL Vite (ex: http://localhost:3002)
3. **Connectez-vous** : `bpk` / `123456`
4. **Les sociétés se chargent AUTOMATIQUEMENT !** ✅

---

## 📊 **RÉSULTAT ATTENDU**

### **Console du Proxy (Terminal 1)**

```
📡 GET /api/Societes
🔄 Proxy: GET https://mombongo.asdc-rdc.org/api/Societes
✅ Réponse: 200
```

### **Console du Navigateur (F12)**

```
📡 Requête API: GET /api/Societes
✅ Réponse API: 200 /api/Societes
✅ Sociétés récupérées: [Array(3)]
📊 Nombre: 3
```

### **Dans le Tableau**

VOS VRAIES SOCIÉTÉS :
- ✅ **Lejecolia** (avec logo !)
- ✅ **KAMUL-INTER**
- ✅ **string**

---

## 🎨 **ARCHITECTURE**

```
┌─────────────────────────────────────────────┐
│  Navigateur (localhost:3002)                │
│  ┌───────────────────────────────────────┐  │
│  │  Application Vue.js                   │  │
│  │  axios.get('/api/Societes')           │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
                    ↓
          (Pas de CORS)
                    ↓
┌─────────────────────────────────────────────┐
│  Proxy Local (localhost:3100)               │
│  ┌───────────────────────────────────────┐  │
│  │  Serveur Express.js                   │  │
│  │  + CORS activé                        │  │
│  │  + Transfert des requêtes             │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
                    ↓
          (Serveur-à-serveur)
                    ↓
┌─────────────────────────────────────────────┐
│  API Mombongo                                │
│  (mombongo.asdc-rdc.org)                    │
│  ┌───────────────────────────────────────┐  │
│  │  /api/Societes                        │  │
│  │  Retourne les données                 │  │
│  └───────────────────────────────────────┘  │
└─────────────────────────────────────────────┘
```

---

## 📋 **CHECKLIST DE DÉMARRAGE**

- [ ] `npm install express cors node-fetch@2` (une fois)
- [ ] Terminal 1 : `npm run proxy` (démarré)
- [ ] Terminal 2 : `npm run dev` (démarré)
- [ ] Navigateur : Ouvrir l'URL Vite
- [ ] Login : `bpk` / `123456`
- [ ] Sociétés affichées automatiquement

---

## ⚡ **AVANTAGES**

1. ✅ **Dynamique** : Chargement automatique depuis l'API
2. ✅ **Temps réel** : Toujours synchronisé avec la BDD
3. ✅ **Complet** : CRUD fonctionne (Create, Read, Update, Delete)
4. ✅ **Pas de CORS** : Le proxy contourne le problème
5. ✅ **Simple** : Juste 2 terminaux à lancer

---

## 🔧 **COMMANDES RAPIDES**

### **Démarrage**
```bash
# Terminal 1
npm run proxy

# Terminal 2 (nouveau terminal)
npm run dev
```

### **Arrêt**
```bash
# Dans chaque terminal
Ctrl + C
```

---

## 🚨 **IMPORTANT**

### **Les 2 serveurs DOIVENT tourner en même temps !**

- ❌ Si seulement Vite → Erreur CORS
- ❌ Si seulement Proxy → Application ne charge pas
- ✅ Les 2 ensemble → Tout fonctionne !

---

## 📞 **EN CAS DE PROBLÈME**

### **Problème : Port 3100 déjà utilisé**

Modifiez le port dans `proxy-server.cjs` :
```javascript
const PORT = 3101  // Changez ici
```

Et dans `src/api/axios.js` :
```javascript
baseURL: 'http://localhost:3101'  // Même port
```

---

**🚀 LANCEZ LES 2 SERVEURS ET VOS SOCIÉTÉS S'AFFICHERONT AUTOMATIQUEMENT !**

```bash
npm install express cors node-fetch@2
npm run proxy  (Terminal 1)
npm run dev    (Terminal 2)
```


