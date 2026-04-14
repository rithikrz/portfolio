import express from 'express'
import cors from 'cors'
import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { nanoid } from 'nanoid'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DB_PATH = path.join(__dirname, 'data', 'db.json')

async function readDb() {
  const raw = await fs.readFile(DB_PATH, 'utf8')
  return JSON.parse(raw)
}

async function writeDb(data) {
  await fs.writeFile(DB_PATH, JSON.stringify(data, null, 2), 'utf8')
}

const app = express()
const PORT = process.env.PORT ?? 3001
const ADMIN_KEY = process.env.ADMIN_KEY ?? 'dev-admin-change-me'

app.use(cors())
app.use(express.json({ limit: '512kb' }))

function requireAdmin(req, res, next) {
  const key = req.header('x-admin-key')
  if (!key || key !== ADMIN_KEY) {
    res.status(401).json({ error: 'Unauthorized' })
    return
  }
  next()
}

app.get('/api/skills', async (_req, res) => {
  try {
    const db = await readDb()
    res.json(db.skills)
  } catch (e) {
    res.status(500).json({ error: 'Failed to load skills' })
  }
})

app.get('/api/projects', async (_req, res) => {
  try {
    const db = await readDb()
    res.json(db.projects)
  } catch (e) {
    res.status(500).json({ error: 'Failed to load projects' })
  }
})

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body ?? {}
  if (typeof name !== 'string' || name.trim().length < 2) {
    res.status(400).json({ error: 'Name is required' })
    return
  }
  if (typeof email !== 'string' || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    res.status(400).json({ error: 'Valid email is required' })
    return
  }
  if (typeof message !== 'string' || message.trim().length < 10) {
    res.status(400).json({ error: 'Message must be at least 10 characters' })
    return
  }

  try {
    const db = await readDb()
    const entry = {
      id: nanoid(),
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      createdAt: new Date().toISOString(),
    }
    db.contacts.push(entry)
    await writeDb(db)
    res.status(201).json({ ok: true, id: entry.id })
  } catch {
    res.status(500).json({ error: 'Could not save message' })
  }
})

app.put('/api/admin/skills', requireAdmin, async (req, res) => {
  try {
    const skills = req.body
    if (!Array.isArray(skills)) {
      res.status(400).json({ error: 'Body must be a skills array' })
      return
    }
    const db = await readDb()
    db.skills = skills
    await writeDb(db)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Update failed' })
  }
})

app.put('/api/admin/projects', requireAdmin, async (req, res) => {
  try {
    const projects = req.body
    if (!Array.isArray(projects)) {
      res.status(400).json({ error: 'Body must be a projects array' })
      return
    }
    const db = await readDb()
    db.projects = projects
    await writeDb(db)
    res.json({ ok: true })
  } catch {
    res.status(500).json({ error: 'Update failed' })
  }
})

app.listen(PORT, () => {
  console.log(`API listening on http://localhost:${PORT}`)
})
