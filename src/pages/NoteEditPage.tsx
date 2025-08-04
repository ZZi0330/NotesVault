import { useState } from "react"
import useNoteStore from "../store/noteStore"
import { Plus, TagIcon } from "lucide-react"
import { useParams, useRouter } from "@tanstack/react-router"


const NoteEditPage = () => {
  const route = useRouter()
  const { notes, tags, addNote, updateNote, addTag } = useNoteStore()
  const { noteId } = useParams({ strict: false })

  const [newTagName, setNewTagName] = useState('')

  const note = noteId ? notes[noteId] : null
  const [title, setTitle] = useState(note?.title || '')
  const [content, setContent] = useState(note?.content || '')
  const [selectedTagIds, setSelectedTagIds] = useState(note?.tagIds || [])


  const createNote = (e: React.FormEvent) => {
    e.preventDefault()
    if (title.trim() && content.trim()) {
      if (note) {
        updateNote(note.id, { title, content, tagIds: selectedTagIds })
        route.navigate({ to: `/notes/${note.id}` })
      } else {
        const newNoteId = addNote(title, content, selectedTagIds)
        route.navigate({ to: `/notes/${newNoteId}` })
      }
    }
  }

  const handleAddTag = (e: React.FormEvent) => {
    e.preventDefault()

    if (newTagName) {
      const tagId = addTag(newTagName.trim())
      setNewTagName('')
      setSelectedTagIds((prev) => [...prev, tagId])
    }
  }


  const toggleTag = (tagId: string) => {
    setSelectedTagIds((prev) =>
      prev.includes(tagId)
        ? prev.filter((id) => id !== tagId)
        : [...prev, tagId])
  }

  return (
    <section className="flex flex-col gap-8">
      <h1 className="text-4xl font-bold">
        {note ? '编辑记录' : '新建记录'}
        </h1>

      <form
        onSubmit={createNote}
        className="grid lg:grid-cols-2 gap-8"
      >
        <div className="space-y-6">

          <div className="flex flex-col gap-y-4">
            <label htmlFor="title" className="font-bold text-2xl">标题</label>
            <input
              className="px-4 py-2 outline-none text-lg rounded-md bg-gray-700 focus:bg-gray-800"
              type="text"
              onChange={(e) => setTitle(e.target.value)}
              value={title}
              id="title"
              required
            />
          </div>

          <div className="flex flex-col gap-y-4">
            <label htmlFor="content" className="font-bold text-2xl">内容</label>
            <textarea
              className="px-4 py-2 outline-none text-sm rounded-md bg-gray-700 focus:bg-gray-800 h-40"
              onChange={(e) => setContent(e.target.value)}
              value={content}
              id="content"
              required
            />
          </div>
        </div>

        <div className="flex flex-col gap-y-4">
          <label htmlFor="tags" className="font-bold text-2xl">标签</label>

          <div className="flex flex-wrap gap-2">
            {
              Object.values(tags).map((tag) => (
                <button
                  key={tag.id}
                  onClick={() => toggleTag(tag.id)}
                  type="button"
                  className={`flex gap-2 items-center px-4 py-2 rounded-md ${selectedTagIds.includes(tag.id) ? 'bg-blue-500' : 'bg-gray-700'}`}
                >
                  <TagIcon className="w-5 h-5" />
                  {tag.name}
                </button>
              ))
            }
          </div>

          <input
            className="px-4 py-2 outline-none text-lg rounded-md bg-gray-700 focus:bg-gray-800 w-60"
            type="text"
            placeholder="新标签"
            onChange={(e) => setNewTagName(e.target.value)}
            value={newTagName}
            id="newTagName"
          />

          <button
            type="button"
            onClick={handleAddTag}
            className="flex items-center gap-2 justify-center px-4 py-2 w-25 h-12 rounded-md bg-gray-700 hover:bg-gray-800 transition-colors"
          >
            <Plus className="w-5 h-5" /> 添加
          </button>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <button
            type="button"
            className="flex gap-2 items-center px-4 py-2 h-12 rounded-md bg-gray-700 hover:bg-gray-800 transition-colors justify-center"
            onClick={() => {
              route.navigate({ to: '../../' })
            }}
          >
            取消
          </button>

          <button
            type="submit"
            className="flex gap-2 items-center px-4 py-2 h-12 rounded-md bg-gray-700 hover:bg-gray-800 transition-colors justify-center"
          >
            {note ? '保存' : '创建'}
          </button>
        </div>
      </form>
    </section>
  )
}

export default NoteEditPage