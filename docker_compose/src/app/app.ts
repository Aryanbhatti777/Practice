import express from 'express'
import morgan from 'morgan'
import sendResponse from '../utils/response.utils.js'
import notesRouter from '../routes/notes.routes.js'

const app = express()

app.use(morgan('dev'))
app.use(express.json())

app.use('/api/notes', notesRouter)

app.get('/api/health', (req, res) => {
   sendResponse(res, 200, "All good", {name: "Aryan"})
})

export default app;