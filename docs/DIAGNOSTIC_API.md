# 🔍 Diagnostic API - Instructions

## 📋 **ÉTAPES À SUIVRE**

### **1. Ouvrir la Console du Navigateur**
- Appuyez sur **F12**
- Ou clic droit → "Inspecter"
- Allez dans l'onglet **"Console"**

### **2. Regardez les Messages**

Cherchez ces messages :
```
📡 Requête API: GET /api/Societes
❌ Erreur API: [message]
```

**Copiez-moi TOUT le message d'erreur !**

---

### **3. Vérifiez l'Onglet Network**

1. F12 → Onglet **"Network"** (Réseau)
2. Rechargez la page (Ctrl+R)
3. Cherchez la ligne **"Societes"**
4. Cliquez dessus
5. Regardez :
   - **Status** : 200, 404, 401, 500 ?
   - **Response** : Que retourne l'API ?
   - **Headers** : Le token est-il envoyé ?

**Faites une capture d'écran ou copiez les infos !**

---

### **4. Test Direct dans la Console**

Dans la console, collez et exécutez :
```javascript
fetch('https://mombongo.asdc-rdc.org/api/Societes')
  .then(r => {
    console.log('Status:', r.status);
    return r.json();
  })
  .then(d => {
    console.log('Données:', d);
    console.table(d);
  })
  .catch(e => console.error('Erreur:', e))
```

**Partagez-moi le résultat !**


