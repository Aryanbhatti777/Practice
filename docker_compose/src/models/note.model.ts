import { model, Schema } from 'mongoose'

export interface NoteFields {
    title: string
    content: string
}

const noteSchema = new Schema<NoteFields>({
    title: {
        type: String,
        required: true,
        trim: true
    },
    content: {
        type: String,
        default: ''
    }
}, {
    timestamps: true
})

const Note = model<NoteFields>('Note', noteSchema)

export default Note
