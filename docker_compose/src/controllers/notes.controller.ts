import { isValidObjectId } from 'mongoose'
import type { Request, Response } from 'express'
import sendResponse from '../utils/response.utils.js'
import {
    createNote,
    deleteNote,
    getNoteById,
    getNotes,
    updateNote
} from '../dao/notes.dao.js'
import type { NoteFields } from '../models/note.model.js'

function isRequestBody(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

export async function createNoteController(req: Request, res: Response) {
    if (!isRequestBody(req.body)) {
        return sendResponse(res, 400, 'A JSON object is required')
    }

    const { title, content } = req.body
    if (typeof title !== 'string' || title.trim().length === 0) {
        return sendResponse(res, 400, 'A non-empty title is required')
    }
    if (content !== undefined && typeof content !== 'string') {
        return sendResponse(res, 400, 'Content must be a string')
    }

    const note = await createNote({
        title: title.trim(),
        content: typeof content === 'string' ? content : ''
    })

    return sendResponse(res, 201, 'Note created', note)
}

export async function getNotesController(_req: Request, res: Response) {
    const notes = await getNotes()
    return sendResponse(res, 200, 'Notes retrieved', notes)
}

export async function getNoteController(req: Request, res: Response) {
    const { id } = req.params
    if (typeof id !== 'string' || !isValidObjectId(id)) {
        return sendResponse(res, 400, 'Invalid note id')
    }

    const note = await getNoteById(id)
    if (!note) {
        return sendResponse(res, 404, 'Note not found')
    }

    return sendResponse(res, 200, 'Note retrieved', note)
}

export async function updateNoteController(req: Request, res: Response) {
    const { id } = req.params
    if (typeof id !== 'string' || !isValidObjectId(id)) {
        return sendResponse(res, 400, 'Invalid note id')
    }
    if (!isRequestBody(req.body)) {
        return sendResponse(res, 400, 'A JSON object is required')
    }

    const keys = Object.keys(req.body)
    if (keys.length === 0 || keys.some((key) => key !== 'title' && key !== 'content')) {
        return sendResponse(res, 400, 'Provide title or content to update')
    }

    const updates: Partial<NoteFields> = {}
    if ('title' in req.body) {
        if (typeof req.body.title !== 'string' || req.body.title.trim().length === 0) {
            return sendResponse(res, 400, 'Title must be a non-empty string')
        }
        updates.title = req.body.title.trim()
    }
    if ('content' in req.body) {
        if (typeof req.body.content !== 'string') {
            return sendResponse(res, 400, 'Content must be a string')
        }
        updates.content = req.body.content
    }

    const note = await updateNote(id, updates)
    if (!note) {
        return sendResponse(res, 404, 'Note not found')
    }

    return sendResponse(res, 200, 'Note updated', note)
}

export async function deleteNoteController(req: Request, res: Response) {
    const { id } = req.params
    if (typeof id !== 'string' || !isValidObjectId(id)) {
        return sendResponse(res, 400, 'Invalid note id')
    }

    const note = await deleteNote(id)
    if (!note) {
        return sendResponse(res, 404, 'Note not found')
    }

    return sendResponse(res, 200, 'Note deleted', note)
}
