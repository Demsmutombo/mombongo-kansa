# 🔄 INSTRUCTIONS DE REDÉMARRAGE - À FAIRE MAINTENANT

## ⚠️ **PROBLÈME IDENTIFIÉ**

```
CORS Error: The 'Access-Control-Allow-Origin' header contains multiple values '*, *'
```

**Cause :** Le serveur backend Mombongo a un problème de configuration CORS (il envoie le header deux fois).

**Solution :** Utiliser le **proxy Vite** qui contourne ce problème.

---

## 🛠️ **ÉTAPES OBLIGATOIRES**

### **1️⃣ ARRÊTER LE SERVEUR**

Dans le terminal PowerShell :

**Appuyez sur :**
```
Ctrl + C
```

**Attendez de voir :**
```
PS E:\KANSAS CONSULTING\mombongo_plateforme_de_gestion>
```

---

### **2️⃣ REDÉMARRER LE SERVEUR**

**Tapez et exécutez :**
```bash
npm run dev
```

**Attendez de voir :**
```
VITE v5.4.20  ready in XXXX ms
➜  Local:   http://localhost:XXXX/
```

---

### **3️⃣ OUVRIR L'APPLICATION**

1. **Notez le port** (ex: 3002, 3003, etc.)
2. **Ouvrez votre navigateur**
3. **Allez sur** l'URL affichée
4. **Connectez-vous** : `bpk` / `123456`

---

## 🎯 **RÉSULTAT ATTENDU**

### **Dans le Terminal Vite**

Vous devriez voir :
```
📡 Proxy Request: GET /api/Societes
✅ Proxy Response: 200 /api/Societes
```

### **Dans la Console Navigateur (F12)**

```
🔄 Utilisation du proxy Vite (contourne CORS)
📡 Proxy Vite → https://mombongo.asdc-rdc.org/api/Societes
📡 Requête API: GET /api/Societes
✅ Réponse API: 200 /api/Societes
✅ Sociétés récupérées: [Array(3)]
📊 Nombre: 3
```

### **Dans le Tableau**

Vos 3 sociétés :
- ✅ Lejecolia
- ✅ KAMUL-INTER
- ✅ string

---

## 🚨 **POURQUOI LE REDÉMARRAGE EST OBLIGATOIRE**

Le fichier `vite.config.js` a été modifié avec :
- Timeout augmenté
- Logs de proxy
- Configuration CORS

**Vite ne recharge PAS automatiquement ce fichier.**

**Il FAUT redémarrer le serveur !**

---

## 📋 **CHECKLIST**

- [ ] Terminal : Ctrl+C
- [ ] Serveur arrêté
- [ ] Commande : `npm run dev`
- [ ] Serveur redémarré
- [ ] Port noté
- [ ] Navigateur ouvert sur le bon port
- [ ] Login effectué
- [ ] Console ouverte (F12)
- [ ] Logs vérifiés

---

## 💡 **SI LE PROBLÈME PERSISTE**

Le problème CORS vient du **serveur backend** qui doit être corrigé.

**Solutions alternatives :**
1. Demander à l'équipe backend de corriger les headers CORS
2. Utiliser un proxy externe (CORS Anywhere)
3. Continuer avec les données de test en attendant

---

**🔄 REDÉMARREZ LE SERVEUR MAINTENANT !**

**Ctrl+C → npm run dev → Ouvrir navigateur**


