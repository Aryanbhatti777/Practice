import { Router } from 'express'
import {
    createNoteController,
    deleteNoteController,
    getNoteController,
    getNotesController,
    updateNoteController
} from '../controllers/notes.controller.js'

const notesRouter = Router()

notesRouter.post('/', createNoteController)
notesRouter.get('/', getNotesController)
notesRouter.get('/:id', getNoteController)
notesRouter.patch('/:id', updateNoteController)
notesRouter.delete('/:id', deleteNoteController)

export default notesRouter
