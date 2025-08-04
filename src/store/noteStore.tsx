import { create } from "zustand"
import { persist } from "zustand/middleware"
import type { NoteStore } from "../types/index";


const useNoteStore = create<NoteStore>()(
    persist(
        (set) => ({
            notes: {},
            tags: {},

            addNote: (title, content, tagIds) => {
                const id = crypto.randomUUID()
                const timeStamp = Date.now()

                set((state) => ({
                    notes: {
                        ...state.notes,
                        [id]: {
                            id,
                            title,
                            content,
                            tagIds,
                            createdAt: timeStamp,
                            updatedAt: timeStamp
                        }
                    }
                }))

                return id
            },

            updateNote: (noteId, updates) => {
                set((state) => ({
                    notes: {
                        ...state.notes,
                        [noteId]: {
                            ...state.notes[noteId],
                            ...updates,
                            updatedAt: Date.now()
                        }
                    }
                }))
            },

            deleteNote: (noteId) => {
                set((state) => {
                    const { [noteId]: _, ...remainingNotes } = state.notes
                    return { notes: remainingNotes }
                })
            },

            addTag: (name) => {
                const id = crypto.randomUUID()
                set((state) => ({
                    tags: {
                        ...state.tags,
                        [id]: { id, name }
                    }
                }))
                return id
            },

            deleteTag: (tagId) => {
                set((state) => {
                    const { [tagId]: _, ...remainingTags } = state.tags
                    const updatedNotes = Object.entries(state.notes).reduce(
                        (acc, [noteId, note]) => ({
                            ...acc,
                            [noteId]: {
                                ...note,
                                tagIds: note.tagIds.filter((id) => id !== tagId),
                            },
                        }),
                        {}
                    );

                    return {
                        tags: remainingTags,
                        notes: updatedNotes,
                    };
                })
            },

            updateTag: (tagId, updates) => {
                set((state) => ({
                    tags: {
                        ...state.tags,
                        [tagId]: {
                            ...state.tags[tagId],
                            ...updates
                        }
                    }
                }))
            }


        }),
        { name: "Notes-Vault" }
    )
)

export default useNoteStore