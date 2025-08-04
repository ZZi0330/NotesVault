interface Note {
    id: string
    title: string
    content: string
    tagIds: string[]
    createdAt: number
    updatedAt: number
}

interface Tag {
    id: string
    name: string
}

export interface NoteStore {
    notes: Record<string, Note>
    tags: Record<string, Tag>
    addNote: (title: string, content: string, tagIds: string[]) => void
    updateNote: (noteId: string, updates: Partial<Omit<Note, 'id'>>) => void
    addTag: (name: string) => string
    deleteNote: (noteId: string) => void
    deleteTag: (tagId: string) => void
    updateTag: (tagId: string, updates: Partial<Tag>) => void
}