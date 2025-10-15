// Serveur Proxy Local pour contourner le problème CORS de l'API Mombongo
const express = require('express')
const cors = require('cors')
const fetch = require('node-fetch')

const app = express()
const PORT = 3100
const API_BASE = 'https://mombongo.asdc-rdc.org'

// Activer CORS pour toutes les requêtes
app.use(cors())
app.use(express.json())

// Logs
app.use((req, res, next) => {
  console.log(`📡 ${req.method} ${req.url}`)
  next()
})

// Proxy pour /api/*
app.all('/api/*', async (req, res) => {
  const apiPath = req.url
  const targetUrl = `${API_BASE}${apiPath}`
  
  console.log(`🔄 Proxy: ${req.method} ${targetUrl}`)

  try {
    const options = {
      method: req.method,
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
        // Transférer le token si présent
        ...(req.headers.authorization && { 'Authorization': req.headers.authorization })
      }
    }

    // Ajouter le body pour POST/PUT/PATCH
    if (['POST', 'PUT', 'PATCH'].includes(req.method)) {
      options.body = JSON.stringify(req.body)
    }

    const response = await fetch(targetUrl, options)
    const data = await response.json()

    console.log(`✅ Réponse: ${response.status}`)
    
    res.status(response.status).json(data)
  } catch (error) {
    console.error('❌ Erreur proxy:', error.message)
    res.status(500).json({
      error: 'Erreur du serveur proxy',
      message: error.message
    })
  }
})

app.listen(PORT, () => {
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('🚀 Serveur Proxy Mombongo démarré !')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log(`📡 Écoute sur: http://localhost:${PORT}`)
  console.log(`🔄 Proxy vers: ${API_BASE}`)
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
  console.log('')
  console.log('💡 Utilisation:')
  console.log(`   http://localhost:${PORT}/api/Societes`)
  console.log(`   → ${API_BASE}/api/Societes`)
  console.log('')
  console.log('✅ Contourne le problème CORS du serveur backend')
  console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━')
})

