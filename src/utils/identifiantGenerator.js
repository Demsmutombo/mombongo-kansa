/**
 * Générateur d'identifiant unique pour les sociétés
 * Format: PREFIX-XXXX (ex: LJC-2501, KML-2502)
 */

/**
 * Générer un identifiant unique basé sur le nom de la société
 * @param {string} nomSociete - Nom de la société
 * @param {Array} societesList - Liste des sociétés existantes (pour vérifier l'unicité)
 * @returns {string} Identifiant unique
 */
export function genererIdentifiantSociete(nomSociete, societesList = []) {
  // Extraire les premières lettres du nom (max 3)
  const prefix = extrairePrefix(nomSociete)
  
  // Générer un numéro séquentiel
  const numero = genererNumeroUnique(prefix, societesList)
  
  // Format final: PREFIX-NUMERO
  return `${prefix}-${numero}`
}

/**
 * Extraire un préfixe de 3 lettres du nom de la société
 * @param {string} nomSociete - Nom de la société
 * @returns {string} Préfixe de 3 lettres en majuscules
 */
function extrairePrefix(nomSociete) {
  // Nettoyer le nom (enlever caractères spéciaux, espaces)
  const nomNettoye = nomSociete
    .toUpperCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '') // Enlever les accents
    .replace(/[^A-Z]/g, '') // Garder seulement les lettres
  
  if (nomNettoye.length === 0) {
    return 'SOC' // Préfixe par défaut
  }
  
  // Prendre les 3 premières lettres (ou moins si le nom est court)
  return nomNettoye.substring(0, 3).padEnd(3, 'X')
}

/**
 * Générer un numéro unique pour un préfixe donné
 * @param {string} prefix - Préfixe de la société
 * @param {Array} societesList - Liste des sociétés existantes
 * @returns {string} Numéro unique à 4 chiffres
 */
function genererNumeroUnique(prefix, societesList) {
  // Récupérer tous les identifiants existants avec ce préfixe
  const identifiantsExistants = societesList
    .filter(s => s.identifiant && s.identifiant.startsWith(prefix + '-'))
    .map(s => {
      const parts = s.identifiant.split('-')
      return parts.length > 1 ? parseInt(parts[1]) || 0 : 0
    })
  
  // Trouver le prochain numéro disponible
  let numero = 1001
  
  if (identifiantsExistants.length > 0) {
    const maxNumero = Math.max(...identifiantsExistants)
    numero = maxNumero + 1
  }
  
  return numero.toString().padStart(4, '0')
}

/**
 * Générer un mot de passe temporaire sécurisé
 * Format: Maj + minuscules + chiffres + symbole (8-12 caractères)
 * @returns {string} Mot de passe temporaire
 */
export function genererMotDePasseTemporaire() {
  const longueur = 10
  const majuscules = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'
  const minuscules = 'abcdefghijklmnopqrstuvwxyz'
  const chiffres = '0123456789'
  const symboles = '@#$%&*!'
  
  let motDePasse = ''
  
  // Assurer au moins un caractère de chaque type
  motDePasse += majuscules[Math.floor(Math.random() * majuscules.length)]
  motDePasse += minuscules[Math.floor(Math.random() * minuscules.length)]
  motDePasse += chiffres[Math.floor(Math.random() * chiffres.length)]
  motDePasse += symboles[Math.floor(Math.random() * symboles.length)]
  
  // Remplir le reste
  const tousCaracteres = majuscules + minuscules + chiffres + symboles
  for (let i = motDePasse.length; i < longueur; i++) {
    motDePasse += tousCaracteres[Math.floor(Math.random() * tousCaracteres.length)]
  }
  
  // Mélanger les caractères
  return melangerChaine(motDePasse)
}

/**
 * Mélanger les caractères d'une chaîne
 * @param {string} chaine - Chaîne à mélanger
 * @returns {string} Chaîne mélangée
 */
function melangerChaine(chaine) {
  const arr = chaine.split('')
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr.join('')
}

/**
 * Valider la force d'un mot de passe
 * @param {string} motDePasse - Mot de passe à valider
 * @returns {Object} Résultat de la validation
 */
export function validerMotDePasse(motDePasse) {
  const erreurs = []
  
  if (motDePasse.length < 8) {
    erreurs.push('Le mot de passe doit contenir au moins 8 caractères')
  }
  
  if (!/[A-Z]/.test(motDePasse)) {
    erreurs.push('Le mot de passe doit contenir au moins une majuscule')
  }
  
  if (!/[a-z]/.test(motDePasse)) {
    erreurs.push('Le mot de passe doit contenir au moins une minuscule')
  }
  
  if (!/[0-9]/.test(motDePasse)) {
    erreurs.push('Le mot de passe doit contenir au moins un chiffre')
  }
  
  if (!/[@#$%&*!]/.test(motDePasse)) {
    erreurs.push('Le mot de passe doit contenir au moins un symbole (@#$%&*!)')
  }
  
  return {
    valide: erreurs.length === 0,
    erreurs,
    force: calculerForceMotDePasse(motDePasse)
  }
}

/**
 * Calculer la force d'un mot de passe
 * @param {string} motDePasse - Mot de passe
 * @returns {string} Niveau de force (faible, moyen, fort, très fort)
 */
function calculerForceMotDePasse(motDePasse) {
  let force = 0
  
  if (motDePasse.length >= 8) force++
  if (motDePasse.length >= 12) force++
  if (/[A-Z]/.test(motDePasse)) force++
  if (/[a-z]/.test(motDePasse)) force++
  if (/[0-9]/.test(motDePasse)) force++
  if (/[@#$%&*!]/.test(motDePasse)) force++
  
  if (force <= 2) return 'faible'
  if (force <= 4) return 'moyen'
  if (force <= 5) return 'fort'
  return 'très fort'
}

/**
 * Formater l'affichage d'un identifiant
 * @param {string} identifiant - Identifiant à formater
 * @returns {string} Identifiant formaté
 */
export function formaterIdentifiant(identifiant) {
  if (!identifiant) return ''
  return identifiant.toUpperCase()
}

/**
 * Générer un nom d'utilisateur basé sur l'email ou le nom
 * @param {string} email - Email de l'utilisateur
 * @param {string} nom - Nom de l'utilisateur
 * @returns {string} Nom d'utilisateur
 */
export function genererNomUtilisateur(email, nom = '') {
  if (email) {
    return email.split('@')[0].toLowerCase()
  }
  
  if (nom) {
    return nom.toLowerCase()
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]/g, '')
      .substring(0, 20)
  }
  
  return 'user' + Date.now()
}

export default {
  genererIdentifiantSociete,
  genererMotDePasseTemporaire,
  validerMotDePasse,
  formaterIdentifiant,
  genererNomUtilisateur
}

