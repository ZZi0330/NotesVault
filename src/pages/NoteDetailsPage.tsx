
import { Link, useParams, useRouter } from "@tanstack/react-router"
import useNoteStore from "../store/noteStore"
import { Edit, TagIcon, Trash2 } from "lucide-react"


const NoteDetailsPage = () => {
  const { noteId } = useParams({ strict: false })
  const { notes, tags, deleteNote } = useNoteStore()

  const note = noteId ? notes[noteId] : null

  const router = useRouter()

  const handleDelete = () => {
    if (window.confirm('确定删除?')) {
      deleteNote(note!.id)
      router.navigate({ to: '/notes' })
    }
  }

  return (
    <section className="flex flex-col gap-8">

      <h1 className="text-2xl font-bold px-4 py-2">标题：{note?.title}</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">

      
          <Link to={`/notes/${note?.id}/edit`} className="bg-gray-700 hover:bg-gray-800 flex px-4 py-2 rounded-md justify-center items-center">
            <button className="flex gap-2 items-center justify-center">
            <Edit className="w-5 h-5" /> 编辑 
            </button>
          </Link>
      

        <button 
        className="bg-gray-700 hover:bg-gray-800 flex gap-2 items-center px-4 py-2 rounded-md justify-center"
        onClick={handleDelete}
        >
          <Trash2 className="w-5 h-5" />
          删除
        </button>

      </div>


    <div className="flex gap-x-2 gap-y-1 flex-wrap">
      {
        note?.tagIds.map((tagId) => {
          const tag = tags[tagId];
          if (!tag) return null;
          return (
            <div key={tagId} className="flex gap-2 items-center px-4 py-2 rounded-md bg-gray-800">
              <TagIcon className="w-3 h-3" />
              <span className="text-sm">{tag.name}</span>
            </div>
          );
        })
      }
      
      </div>

      <div className="flex flex-col gap-6">
        <p className="text-sm">{note?.content}</p>

        <div className="flex flex-col gap-4 w-80 rounded-xl bg-gray-600 p-4">
          <p className="text-sm">创建时间：{new Date(note!.createdAt).toLocaleString()}</p>
          <p className="text-sm">更新时间：{new Date(note!.updatedAt).toLocaleString()}</p>
        </div>
      </div>


    </section>
  )
}

export default NoteDetailsPage