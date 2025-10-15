# 📡 API Endpoints Mombongo

## Base URL
```
https://mombongo.asdc-rdc.org/api
```

---

## 🔐 Authentification

### 1. Authentifier un utilisateur
**POST** `/Utilisateurs/Authentifier`

**Body:**
```json
{
  "login": "bpk",
  "MotDePasse": "123456"
}
```

**Response:**
```json
{
  "idUtilisateur": "8",
  "nomUtilisateur": "kalambayi",
  "postNomUtilisateur": "billy",
  "prenomUtilisateur": "paul",
  "sexe": "M",
  "dateNaissance": "1990-05-09T00:00:00",
  "numeroTelephone": "0893004260",
  "email": "bpk@gmail.com",
  "login": "bpk",
  "motDePasse": "123456",
  "isConnected": false,
  "idSite": "2",
  "idRole": "1",
  "province": "kinshasa",
  "ville": "Kinshasa",
  "commune": "masina",
  "quartier": "sans fil",
  "avenue": "orientaion",
  "numero": "3",
  "dateCreation": "2025-10-13T17:20:37.366073",
  "dateLastModification": "2025-10-13T15:20:30.831",
  "statut": true
}
```

---

## 👤 Utilisateurs

### 2. Récupérer un utilisateur par ID
**GET** `/Utilisateurs/{id}`

**Exemple:**
```
GET /Utilisateurs/8
```

**Response:** Même structure que l'authentification

---

### 3. Rechercher des utilisateurs
**GET** `/Utilisateurs/search`

**Query Parameters:**
```
?term=paul
?email=bpk@gmail.com
?login=bpk
```

**Response:**
```json
[
  {
    "idUtilisateur": "8",
    "nomUtilisateur": "kalambayi",
    ...
  }
]
```

---

### 4. Lister tous les utilisateurs
**GET** `/Utilisateurs`

**Response:**
```json
[
  {
    "idUtilisateur": "1",
    ...
  },
  {
    "idUtilisateur": "2",
    ...
  }
]
```

---

## 📝 Notes

- Tous les endpoints nécessitent `Content-Type: application/json`
- Le champ `MotDePasse` doit avoir une **majuscule** (M)
- Les IDs sont des strings, pas des numbers
- Les dates sont au format ISO 8601


