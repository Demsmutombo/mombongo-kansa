# 🔐 Informations de Connexion - Mombongo

## 📡 Configuration API

**URL de l'API :** `https://mombongo.asdc-rdc.org/api`

---

## 🔑 Authentification

### Endpoint de connexion
```
POST https://mombongo.asdc-rdc.org/api/Utilisateurs/Authentifier
```

### Format de la requête
```json
{
  "login": "votre_email_ou_login",
  "MotDePasse": "votre_mot_de_passe"
}
```

---

## 👤 Exemple d'Utilisateur

**ID Utilisateur :** 8  
**URL :** `https://mombongo.asdc-rdc.org/api/Utilisateurs/8`

---

## 📝 Comment se connecter

1. **Lancez l'application :**
   ```bash
   npm run dev
   ```

2. **Accédez à la page de connexion :**
   ```
   http://localhost:3001/login
   ```

3. **Entrez vos identifiants :**
   - **Email/Login :** Votre identifiant Mombongo
   - **Mot de passe :** Votre mot de passe Mombongo

4. **Cliquez sur "Se connecter"**

---

## ⚙️ Configuration

L'application est maintenant configurée pour utiliser l'API Mombongo :

- ✅ Base URL : `https://mombongo.asdc-rdc.org/api`
- ✅ Endpoint d'authentification : `/Utilisateurs/Authentifier`
- ✅ Endpoint utilisateur : `/Utilisateurs/{id}`
- ✅ Support CORS configuré
- ✅ Timeout : 30 secondes

---

## 🚨 Notes importantes

1. **Assurez-vous que l'API est accessible** depuis votre navigateur
2. **Les identifiants doivent être valides** dans la base de données Mombongo
3. **Le champ "MotDePasse"** doit commencer par une majuscule (format API)
4. **Les données utilisateur** incluent : idUtilisateur, nomComplet, email, idSite, idSociete, etc.

---

## 🔧 Structure de réponse attendue

```json
{
  "idUtilisateur": 8,
  "nomComplet": "Nom de l'utilisateur",
  "login": "username",
  "email": "email@example.com",
  "adresseEmail": "email@example.com",
  "numeroTelephone": "+243...",
  "fonction": "role",
  "idSite": 1,
  "idSociete": 1
}
```

---

## 📞 Support

Si vous rencontrez des problèmes de connexion :
1. Vérifiez que l'API est en ligne
2. Testez l'endpoint directement dans Postman/Insomnia
3. Vérifiez vos identifiants
4. Consultez la console du navigateur pour les erreurs

---

© 2024 Kansa Business - Plateforme Mombongo


