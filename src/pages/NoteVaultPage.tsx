import { Link } from "@tanstack/react-router"
import { Plus, TagIcon } from "lucide-react"
import useNoteStore from "../store/noteStore"

const NoteVaultPage = () => {

  const { notes, tags } = useNoteStore()

  const allNotes = Object.values(notes).sort((a, b) => b.updatedAt - a.updatedAt)


  return (
    <section className="flex flex-col gap-8">

      <div className="flex gap-20 justify-start md:justify-between items-center px-5">
        <h1 className="text-2xl font-bold px-4 py-2">记录</h1>
        <Link
          to="/notes/new"
          className="bg-gray-700 hover:bg-gray-800 flex gap-2 items-center px-4 py-2 rounded-md"
        >
          <Plus className="w-5 h-5" />
          添加
        </Link>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

        {
          allNotes.map((note) => (
            <div key={note.id} className="border-4 border-gray-700 p-4 md:p-6 hover:bg-gray-600 transition-colors rounded-xl group">
              <Link to={`/notes/${note.id}`} className="flex gap-4 flex-col">
                <h2 className="text-xl font-bold">{note.title}</h2>
                <p className="text-sm line-clamp-3">{note.content}</p>

               <div className="flex gap-x-2 gap-y-1 flex-wrap">
                 {
                  note.tagIds.map((tagId) => {
                    const tag = tags[tagId];
                    if (!tag) return null;
                    return (
                      <div key={tagId} className="flex self-start items-center gap-x-2 px-3 py-2 rounded-sm bg-gray-700 text-xs group-hover:bg-gray-900 transition-colors">
                        <TagIcon className="w-3 h-3" />
                        <span>{tag.name}</span>
                      </div>
                    );
                  })
                }
               </div>
               
              </Link>
            </div>
          ))
        }

      </div>

      {
        allNotes.length === 0 && (
          <p className="text-white text-center font-bold text-2xl">还没有笔记，请添加笔记</p>
        )
      }

    </section>

  )
}

export default NoteVaultPage