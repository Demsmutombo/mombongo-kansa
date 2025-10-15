# Système de Facturation avec Impression Directe 🧾

## 🎯 Vue d'ensemble

Un système complet de facturation a été intégré à la plateforme Mombongo permettant de :
- ✅ **Générer automatiquement** une facture après chaque vente
- ✅ **Imprimer directement** la facture en format professionnel
- ✅ **Gérer toutes les factures** (liste, détails, statuts)
- ✅ **Filtrer et rechercher** les factures
- ✅ **Calculer automatiquement** HT, TVA et TTC

---

## 🚀 Fonctionnalités principales

### 1. Génération automatique après vente

Dès qu'une vente est validée :
1. ✅ La facture est générée automatiquement
2. ✅ Un numéro unique est attribué (ex: `FAC-20251015-1430`)
3. ✅ Une fenêtre propose d'imprimer immédiatement
4. ✅ Le client peut choisir "Imprimer" ou "Plus tard"

### 2. Impression professionnelle

La facture imprimée contient :
- ✅ **En-tête** avec logo et informations de la société
- ✅ **Numéro de facture** unique
- ✅ **Date et heure** de génération
- ✅ **Informations client**
- ✅ **Détail des articles** (désignation, quantité, prix, total)
- ✅ **Totaux** (HT, TVA, TTC)
- ✅ **Informations légales** (RCCM, ID NAT, N° IMPOT)
- ✅ **Pied de page** personnalisé

### 3. Gestion complète

Page de gestion accessible via le menu "Factures" :
- ✅ **Liste de toutes les factures**
- ✅ **Filtrage** par statut (Émise, Payée, Annulée)
- ✅ **Filtrage** par période (date début/fin)
- ✅ **Recherche** par numéro ou client
- ✅ **Statistiques** en temps réel
- ✅ **Actions** : Voir, Imprimer, Marquer payée, Annuler

---

## 📋 Processus complet

### Étape 1 : Faire une vente

1. Aller sur **"Ventes"**
2. Sélectionner les articles
3. Choisir le client (optionnel)
4. Valider le paiement
5. Cliquer sur **"Valider la vente"**

### Étape 2 : Proposition d'impression

Une fenêtre s'affiche :
```
✅ Vente validée !

La vente a été enregistrée avec succès.

Voulez-vous imprimer la facture maintenant ?

[🖨️ Imprimer la facture]  [Plus tard]
```

### Étape 3 : Impression

Si vous cliquez sur "Imprimer" :
1. Une nouvelle fenêtre s'ouvre avec la facture formatée
2. La boîte de dialogue d'impression s'ouvre automatiquement
3. Vous pouvez :
   - Imprimer sur papier
   - Enregistrer en PDF
   - Envoyer par email (fonction imprimante)

---

## 🧾 Format de la facture

### Numéro de facture

Format : `FAC-AAAAMMJJ-HHMM`

**Exemples :**
- `FAC-20251015-1430` → 15 octobre 2025 à 14h30
- `FAC-20251020-0915` → 20 octobre 2025 à 09h15

### Structure

```
┌────────────────────────────────────────────────────────┐
│                                                         │
│  SOCIÉTÉ XYZ                    FACTURE: FAC-20251015  │
│  Restaurant                     Date: 15 octobre 2025  │
│  contact@xyz.com                Statut: PAYÉE          │
│  +243 123 456 789                                      │
│  ─────────────────────────────────────────────────────│
│                                                         │
│  FACTURÉ À:                     INFO LÉGALES:          │
│  Client ABC                     RCCM: CD/KIN/...       │
│  client@abc.com                 ID NAT: 01-25-...      │
│  +243 987 654 321               N° IMPOT: A1234567K    │
│                                                         │
│  ─────────────────────────────────────────────────────│
│                                                         │
│  DÉSIGNATION      QTÉ    P.U. HT        TOTAL         │
│  ───────────────────────────────────────────────────  │
│  Article 1         2    50,000 FC    100,000 FC       │
│  Article 2         1    30,000 FC     30,000 FC       │
│                                                         │
│                              Montant HT:  130,000 FC   │
│                              TVA (16%):    20,800 FC   │
│                              ──────────────────────    │
│                              TOTAL TTC:   150,800 FC   │
│                                                         │
│  ─────────────────────────────────────────────────────│
│                                                         │
│  Merci de votre confiance !                            │
│  SOCIÉTÉ XYZ - +243 123 456 789                        │
│  Facture générée électroniquement le 15/10/2025        │
│                                                         │
└────────────────────────────────────────────────────────┘
```

---

## 💼 Page de gestion des factures

### Accès

Menu latéral → **"Factures"**

### Vue d'ensemble

La page affiche :

#### Statistiques en haut
- **Total Factures** : Nombre total (badge bleu)
- **Payées** : Nombre payées (badge vert)
- **En Attente** : Nombre émises (badge orange)
- **Total TTC** : Montant total (badge sombre)

#### Filtres
- **Statut** : Tous / Émise / Payée / Annulée
- **Date début** : Filtrer à partir d'une date
- **Date fin** : Filtrer jusqu'à une date
- **Recherche** : Par numéro de facture ou nom client

#### Tableau des factures
Colonnes :
- **Facture** : Numéro + Date
- **Client** : Nom du client
- **Montant** : TTC (avec HT en petit)
- **Statut** : Badge coloré
- **Actions** : Boutons d'action

### Actions disponibles

| Icône | Action | Description |
|-------|--------|-------------|
| 🖨️ | Imprimer | Ouvre la facture en impression |
| 👁️ | Voir | Affiche les détails dans un modal |
| ✅ | Marquer payée | Change le statut en "Payée" (si émise) |
| ❌ | Annuler | Annule la facture (si non annulée) |

---

## 📊 Calculs automatiques

### TVA (16%)

Le système calcule automatiquement :

```javascript
montantHT = montantTotal / 1.16
montantTVA = montantTotal - montantHT
montantTTC = montantTotal
```

**Exemple :**
- Total panier : 116,000 FC
- Montant HT : 100,000 FC
- TVA (16%) : 16,000 FC
- **Total TTC : 116,000 FC**

### Lignes de facturation

Chaque ligne contient :
- **Nom de l'article**
- **Quantité vendue**
- **Prix unitaire HT**
- **Total ligne** = Quantité × Prix unitaire

---

## 🎨 Template d'impression

Le template est **responsive** et optimisé pour :
- ✅ **Impression papier** (A4)
- ✅ **Export PDF** (via impression → Enregistrer en PDF)
- ✅ **Email** (imprimer → Envoyer par email)

### Optimisations d'impression

```css
@media print {
    body { padding: 0; }
    .facture { border: none; }
}
```

Les éléments inutiles sont automatiquement masqués à l'impression.

---

## 🔧 Configuration

### Modifier le taux de TVA

Dans `src/api/factures.js` :

```javascript
calculerMontants(montantHT, tauxTVA = 16) {
  // Changer 16 par votre taux (ex: 18)
  const montantTVA = montantHT * (tauxTVA / 100)
  const montantTTC = montantHT + montantTVA
  
  return { montantHT, montantTVA, montantTTC, tauxTVA }
}
```

### Personnaliser le template

Le template HTML est dans `src/pages/societe/Ventes.vue` :

```javascript
function genererHTMLFacture(facture, societe) {
  return `
    <!DOCTYPE html>
    <!-- Votre template personnalisé ici -->
  `
}
```

Vous pouvez modifier :
- Couleurs
- Logo
- Textes
- Mise en page

---

## 📱 Cas d'usage

### Scénario 1 : Vente avec impression immédiate

1. **Faire une vente** dans le point de vente
2. **Valider la vente**
3. **Popup** : "Voulez-vous imprimer la facture ?"
4. **Cliquer** "Imprimer"
5. ✅ La facture s'ouvre et s'imprime automatiquement

### Scénario 2 : Réimprimer une ancienne facture

1. **Aller sur** "Factures"
2. **Trouver** la facture dans la liste
3. **Cliquer** sur 🖨️ (bouton imprimer)
4. ✅ La facture s'ouvre et s'imprime

### Scénario 3 : Marquer une facture comme payée

1. **Aller sur** "Factures"
2. **Trouver** une facture avec statut "Émise"
3. **Cliquer** sur ✅ (marquer payée)
4. ✅ Le statut change en "Payée"
5. ✅ Le badge devient vert

### Scénario 4 : Annuler une facture

1. **Aller sur** "Factures"
2. **Cliquer** sur ❌ (annuler)
3. **Confirmer** l'annulation
4. ✅ Le statut change en "Annulée"
5. ✅ Le badge devient gris

---

## 📊 Statuts des factures

### Émise (Badge orange)
- Facture créée mais pas encore payée
- Actions possibles : Imprimer, Voir, Marquer payée, Annuler

### Payée (Badge vert)
- Facture payée par le client
- Actions possibles : Imprimer, Voir, Annuler

### Annulée (Badge gris)
- Facture annulée (erreur, retour, etc.)
- Actions possibles : Imprimer (avec mention annulée), Voir

---

## 🖨️ Options d'impression

Lors de l'impression, vous pouvez choisir :

### 1. Imprimer sur papier
- Imprimante connectée
- Format A4
- Qualité : Normale ou Brouillon

### 2. Enregistrer en PDF
- Sélectionner "Enregistrer en PDF"
- Choisir l'emplacement
- Le PDF est créé

### 3. Envoyer par email
- Sur certaines imprimantes
- Fonction "Envoyer par email"
- Joint le PDF automatiquement

---

## 📁 Structure des fichiers

### Fichiers créés

1. ✅ `src/api/factures.js` - API complète des factures
2. ✅ `src/pages/societe/Factures.vue` - Page de gestion
3. ✅ `docs/SYSTEME_FACTURATION.md` - Documentation

### Fichiers modifiés

1. ✅ `src/pages/societe/Ventes.vue` - Intégration impression
2. ✅ `src/router/index.js` - Route factures
3. ✅ `src/layouts/SocieteLayout.vue` - Menu factures

---

## 🧪 Tests à effectuer

### Test 1 : Vente avec facture

1. ✅ Aller sur "Ventes"
2. ✅ Ajouter des articles au panier
3. ✅ Valider la vente
4. ✅ **Vérifier** : Popup "Imprimer la facture ?"
5. ✅ Cliquer "Imprimer"
6. ✅ **Vérifier** : Fenêtre d'impression s'ouvre
7. ✅ **Vérifier** : Facture bien formatée

### Test 2 : Gestion des factures

1. ✅ Aller sur "Factures"
2. ✅ **Vérifier** : Statistiques affichées
3. ✅ **Vérifier** : Liste des factures
4. ✅ Filtrer par statut "Payée"
5. ✅ **Vérifier** : Seules les factures payées s'affichent

### Test 3 : Impression depuis la liste

1. ✅ Dans "Factures", cliquer sur 🖨️
2. ✅ **Vérifier** : Facture s'ouvre correctement
3. ✅ **Vérifier** : Toutes les informations présentes
4. ✅ Tester l'enregistrement en PDF

### Test 4 : Changement de statut

1. ✅ Trouver une facture "Émise"
2. ✅ Cliquer sur ✅ (marquer payée)
3. ✅ **Vérifier** : Statut devient "Payée"
4. ✅ **Vérifier** : Badge devient vert

---

## 💡 Exemples de numéros

Le numéro de facture est unique et contient la date/heure :

| Numéro | Date | Heure |
|--------|------|-------|
| `FAC-20251015-1430` | 15 oct 2025 | 14:30 |
| `FAC-20251015-1431` | 15 oct 2025 | 14:31 |
| `FAC-20251016-0900` | 16 oct 2025 | 09:00 |

Impossible d'avoir deux factures avec le même numéro (timestamp unique).

---

## 🎯 Avantages du système

### Pour la société
- ✅ **Gain de temps** : Génération automatique
- ✅ **Professionnalisme** : Factures bien formatées
- ✅ **Conformité** : Informations légales complètes
- ✅ **Traçabilité** : Numérotation unique et chronologique

### Pour les clients
- ✅ **Facture immédiate** : Impression sur place
- ✅ **Format PDF** : Enregistrement facile
- ✅ **Informations claires** : Détail de chaque article
- ✅ **Légal** : Toutes les mentions obligatoires

### Pour la comptabilité
- ✅ **Historique complet** : Toutes les factures conservées
- ✅ **Filtrage facile** : Par période, statut, client
- ✅ **Export possible** : Via impression PDF
- ✅ **Statistiques** : Totaux calculés automatiquement

---

## 🔍 Détails techniques

### API Factures

Endpoints disponibles :

```
GET    /api/Factures                    → Toutes les factures
GET    /api/Factures/{id}               → Une facture
GET    /api/Factures/client/{id}        → Factures d'un client
GET    /api/Factures/periode?debut&fin  → Factures par période
POST   /api/Factures/depuis-vente/{id}  → Créer depuis vente
POST   /api/Factures                    → Créer manuellement
PUT    /api/Factures/{id}               → Modifier
PUT    /api/Factures/{id}/payer         → Marquer payée
PUT    /api/Factures/{id}/annuler       → Annuler
```

### Structure de données

```json
{
  "id": 1,
  "numeroFacture": "FAC-20251015-1430",
  "dateFacture": "2025-10-15T14:30:00",
  "idClient": 5,
  "nomClient": "Client ABC",
  "emailClient": "client@abc.com",
  "telephoneClient": "+243 123 456 789",
  "montantHT": 100000,
  "montantTVA": 16000,
  "montantTTC": 116000,
  "tauxTVA": 16,
  "statut": "payee",
  "lignes": [
    {
      "nomArticle": "Article 1",
      "quantite": 2,
      "prixUnitaire": 50000,
      "total": 100000
    }
  ],
  "notes": "Remarques éventuelles"
}
```

---

## ⚙️ Personnalisation

### Logo de la société

Le logo s'affiche automatiquement s'il est configuré dans la société :

```javascript
// Dans la facture
<h1>${societe?.nomSociete}</h1>
// Le logo peut être ajouté ici
```

### Textes personnalisés

Modifier dans `genererHTMLFacture()` :

```javascript
<div class="footer">
    <p><strong>Merci de votre confiance !</strong></p>
    <p>Votre texte personnalisé ici</p>
</div>
```

### Couleurs

Modifier dans les styles CSS du template :

```css
/* Couleur principale (actuellement bleu turquoise) */
.header {
    border-bottom: 3px solid #17a2b8;
}

th {
    background: #17a2b8;
}
```

---

## 🚀 Workflow recommandé

### Vente en magasin

1. **Client choisit** ses articles
2. **Vendeur** scanne ou ajoute les articles
3. **Validation** du paiement
4. **Impression automatique** de la facture
5. **Remise** de la facture au client

### Vente à distance

1. **Prise de commande** par téléphone/email
2. **Validation** de la vente
3. **Génération** de la facture
4. **Export PDF** via impression
5. **Envoi par email** au client

### Comptabilité mensuelle

1. **Aller sur** "Factures"
2. **Filtrer** par période (ex: 1-31 octobre)
3. **Consulter** les statistiques
4. **Exporter** si nécessaire (impression multiple)
5. **Archivage** des données

---

## 📱 Responsive et compatibilité

### Navigateurs supportés
- ✅ Chrome / Edge (recommandé)
- ✅ Firefox
- ✅ Safari
- ✅ Opera

### Appareils
- ✅ **Desktop** : Expérience complète
- ✅ **Tablette** : Interface adaptée
- ✅ **Mobile** : Consultation et impression possible

### Imprimantes
- ✅ **Imprimante standard** : A4, Letter
- ✅ **Imprimante thermique** : Tickets de caisse (à adapter)
- ✅ **PDF** : Tous systèmes

---

## 🐛 Dépannage

### Problème : La fenêtre d'impression ne s'ouvre pas

**Solutions :**
1. Vérifier que les popups ne sont pas bloquées
2. Autoriser les popups pour votre site
3. Essayer avec un autre navigateur

### Problème : La facture ne s'affiche pas correctement

**Solutions :**
1. Vérifier que les données sont complètes
2. Ouvrir la console (F12) pour voir les erreurs
3. Vérifier que la société a toutes ses informations

### Problème : L'impression est vide

**Solutions :**
1. Attendre 1-2 secondes avant d'imprimer
2. Rafraîchir la fenêtre d'impression
3. Vérifier les paramètres d'impression

---

## 📈 Statistiques disponibles

Dans la page Factures, vous voyez :

```
┌──────────────────────────────────────────────────┐
│  Total Factures    Payées    En Attente   Total  │
│       [45]          [38]        [7]      580K FC  │
└──────────────────────────────────────────────────┘
```

Ces statistiques se mettent à jour en temps réel.

---

## 🔮 Améliorations futures possibles

### Fonctionnalités avancées
- [ ] Export Excel de toutes les factures
- [ ] Envoi automatique par email
- [ ] Relances automatiques pour impayés
- [ ] Factures récurrentes (abonnements)
- [ ] Notes de crédit (avoirs)
- [ ] Multi-devises

### Intégrations
- [ ] Comptabilité (export Sage, etc.)
- [ ] Banque (paiement en ligne)
- [ ] ERP externe

### Améliorations template
- [ ] QR Code pour paiement mobile
- [ ] Code-barres
- [ ] Plusieurs langues
- [ ] Thèmes personnalisables

---

## ✅ Récapitulatif

Vous disposez maintenant d'un **système de facturation complet** :

✅ **Génération automatique** après chaque vente  
✅ **Impression directe** en format professionnel  
✅ **Gestion complète** des factures  
✅ **Filtres et recherche** avancés  
✅ **Statistiques en temps réel**  
✅ **Template personnalisable**  
✅ **Conforme aux exigences légales**  

---

**Votre système de facturation est opérationnel ! 🎉**

*Documentation créée le : 15 octobre 2025*  
*Version : 1.0.0*  
*Status : ✅ Production Ready*

