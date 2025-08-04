"use client"

import { useState } from "react"
import useNoteStore from "../store/noteStore"
import { Edit2, Save, TagIcon, Trash2, X } from "lucide-react"

const TagesPage = () => {
const { tags, addTag, deleteTag, updateTag } = useNoteStore()
  const [newTagName, setNewTagName] = useState("");
  const [editingTagId, setEditingTagId] = useState<string | null>(null);
  const [editingTagName, setEditingTagName] = useState("");


  const createdNewTag = (e: React.FormEvent) => {
    e.preventDefault()
    if (newTagName) {
      addTag(newTagName.trim())
      setNewTagName('')
    }
  }

  const handleDeleteTag = (id: string) => {
    if (window.confirm('确定删除?')) {
      deleteTag(id)
    }
  }

  const editingTag = (tagId: string, currentTagName: string) => {
    setEditingTagId(tagId)
    setEditingTagName(currentTagName)

  }


 function handleUpdateTag(tagId: string) {
  if (editingTagName) {
    const updatedTag = { name: editingTagName.trim() }; 
    updateTag(tagId, updatedTag);
    setEditingTagId(null);
    setEditingTagName("");
  }
}

  return (
    <section className="flex flex-col gap-8">

      <h1 className="text-2xl font-bold px-4 py-2">标签汇总</h1>

      <form className="flex flex-col gap-4 md:flex-row" onSubmit={createdNewTag}>
        <div className="flex flex-col gap-4">

          <label htmlFor="tag" className="font-bold text-lg">创建新标签</label>

          <input
            type="text"
            id="tag"
            onChange={(e) => setNewTagName(e.target.value)}
            value={newTagName}
            className="px-4 py-2 outline-none text-lg rounded-md bg-gray-600 focus:bg-gray-700 md:w-120"
          />
        </div>

        <button
          className="flex items-center gap-2 justify-center p-2 rounded-md bg-gray-700 hover:bg-gray-800 transition-colors  md:self-end md:px-10 md:py-2.5"
          type="submit"
        >
          创建
        </button>
       </form>


          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {
            Object.values(tags).map((tag) => (
              <div 
              key={tag.id} 
              className="bg-gray-700 p-6 flex flex-col gap-y-6 sm:flex-row sm:justify-between rounded-xl">

                <div className="flex gap-4 items-start">
                  <TagIcon className="w-7 h-7" />

                  {
                    editingTagId  === tag.id ? (
                      <input 
                      type="text" 
                      value={editingTagName} 
                      onChange={(e) => setEditingTagName(e.target.value)} 
                      className="px-2 py-1 text-xl rounded-sm w-1/2 md:w-full outline-none bg-gray-600"
                      />
                    ) : (
                      <p className="text-lg font-bold">{tag.name}</p>
                    )
                  }

                </div>


              <div className="flex gap-10 items-center self-end">

                  {
                    editingTagId === tag.id ? (
                      <>
                         <button onClick={() => handleUpdateTag(tag.id)}>
                          <Save className="w-6 h-6"/>
                        </button>
                        <button onClick={() => setEditingTagId(null)}>
                          <X className="w-6 h-6"/>
                        </button>
                      </>
                    ) : (
                      <>
                        <button
                        onClick={() => editingTag(tag.id, tag.name)}
                        >
                          <Edit2 className="w-6 h-6" />
                        </button>
                        <button
                          onClick={() => handleDeleteTag(tag.id)}
                        >
                          <Trash2 className="w-6 h-6" />
                        </button>
                      </>
                    )
                  }
                </div>

              </div>
            ))
          }
        </div>

   

      {
        Object.values(tags).length === 0 && (
          <p className="text-white text-center font-bold text-2xl">还没有标签，请添加标签</p>
        )
      }
    </section>
  )
}

export default TagesPage