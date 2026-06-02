const express = require('express')
const cors = require('cors')
const path = require('path')
const fs = require('fs')

const app = express()
app.use(cors({ origin: '*' }))
app.use(express.json())

const DATA_DIR = path.join(__dirname, 'data')
if (!fs.existsSync(DATA_DIR)) {
  fs.mkdirSync(DATA_DIR, { recursive: true })
}
const DATA_FILE = path.join(DATA_DIR, 'messages.json')
if (!fs.existsSync(DATA_FILE)) {
  fs.writeFileSync(DATA_FILE, '[]')
}

// GET /
app.get('/', (req, res) => {
  res.json({
    status: 'online',
    message: 'Newton Joshua Portfolio Backend API is running.',
    endpoints: {
      health: '/health',
      messages: '/api/messages'
    }
  })
})

// POST /api/messages
app.post('/api/messages', (req, res) => {
  const { name, email, message, subject } = req.body
  if (!name || !email || !message) return res.status(400).json({ error: 'Missing fields' })
  const msgs = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'))
  const entry = { id: Date.now(), name, email, subject: subject||'', message, createdAt: new Date().toISOString() }
  msgs.push(entry)
  fs.writeFileSync(DATA_FILE, JSON.stringify(msgs, null, 2))
  res.json({ success: true, message: 'Message saved!' })
})

// GET /api/messages (admin view)
app.get('/api/messages', (req, res) => {
  res.json(JSON.parse(fs.readFileSync(DATA_FILE, 'utf8')))
})

app.get('/health', (req, res) => res.json({ status: 'ok' }))

const PORT = process.env.PORT || 5000
app.listen(PORT, () => console.log(`Backend running on port ${PORT}`))
