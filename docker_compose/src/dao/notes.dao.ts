import Note, { type NoteFields } from '../models/note.model.js'

export function createNote(fields: Pick<NoteFields, 'title' | 'content'>) {
    return Note.create(fields)
}

export function getNotes() {
    return Note.find().sort({ updatedAt: -1 }).exec()
}

export function getNoteById(id: string) {
    return Note.findById(id).exec()
}

export function updateNote(id: string, updates: Partial<NoteFields>) {
    return Note.findByIdAndUpdate(id, updates, {
        new: true,
        runValidators: true
    }).exec()
}

export function deleteNote(id: string) {
    return Note.findByIdAndDelete(id).exec()
}
