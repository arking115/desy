import express from 'express'
import cors from 'cors'
import { teamGroups } from './data/team'
import { projects } from './data/projects'
import { publications } from './data/publications'
import { patents } from './data/patents'

const app = express()
const PORT = 3001

app.use(cors({ origin: 'http://localhost:5173' }))
app.use(express.json())

app.get('/api/team', (_req, res) => {
  res.json(teamGroups)
})

app.get('/api/projects', (_req, res) => {
  res.json(projects)
})

app.get('/api/publications', (_req, res) => {
  res.json(publications)
})

app.get('/api/patents', (_req, res) => {
  res.json(patents)
})

app.listen(PORT, () => {
  console.log(`DeSy API running at http://localhost:${PORT}`)
})
