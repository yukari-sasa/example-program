'use client'

//共通ヘッダー　ログアウト
import Header from '@/components/Header' // ← パスは必要に応じて調整

import { useState, useEffect } from 'react'
import { supabase } from '../../utils/supabaseClient'

type Note = {
  id: number
  title: string
  content: string
  created_at: string
}

export default function NotesPage() {
  const [title, setTitle] = useState('')
  const [notes, setNotes] = useState<Note[]>([])
  const [editingNoteId, setEditingNoteId] = useState<number | null>(null)
  const [editTitle, setEditTitle] = useState('')
  const [editContent, setEditContent] = useState('')
  const [newNoteTitle, setNewNoteTitle] = useState('')
  const [content, setContent] = useState('')
  const [bodyError, setBodyError] = useState('')
  
  //ログイン中のユーザーid取得
  const getUserId = async () => {
  const {
    data: { user },
    error,
  } = await supabase.auth.getUser()

  if (error || !user) {
    alert('ログインしていません')
    return null
  }

  return user.id
}

  // メモ取得　ログインユーザーのメモだけ取得
const fetchNotes = async () => {
  const userId = await getUserId()
  if (!userId) return

  const { data, error } = await supabase
    .from('notes')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false })

  if (error) {
    alert('メモ取得失敗: ' + error.message)
  } else {
    setNotes(data)
  }
}


  useEffect(() => {
    fetchNotes()
  }, [])

  // メモ追加
const [titleError, setTitleError] = useState('')
const [contentError, setContentError] = useState('')

const handleAddNote = async () => {
  setTitleError('')
  setContentError('')
  let hasError = false

  // タイトル必須チェック
  if (!title.trim()) {
    setTitleError('タイトルは必須です')
    hasError = true
  }

  // 本文100文字以内チェック
  if (content.length > 100) {
    setContentError('本文は100文字以内で入力してください')
    hasError = true
  }

  if (hasError) return

  const userId = await getUserId()
  if (!userId) return

  const { error } = await supabase.from('notes').insert([
    {
      title,
      content,
      user_id: userId, // ログインユーザーに紐づけ
    },
  ])

  if (error) {
    alert('メモ追加失敗: ' + error.message)
  } else {
    alert('追加しました')
    setTitle('')
    setContent('')
    fetchNotes() // メモ一覧を更新
  }
}


  // メモ削除
  const handleDeleteNote = async (id: string) => {
  const confirmed = window.confirm('このメモを本当に削除しますか？')
  if (!confirmed) return

  const { error } = await supabase.from('notes').delete().eq('id', id)
  if (error) {
    alert('削除失敗: ' + error.message)
  } else {
      fetchNotes()
    }
  }

  // メモ編集開始
  const startEditing = (note: Note) => {
    setEditingNoteId(note.id)
    setEditTitle(note.title)
    setEditContent(note.content)
  }

  // メモ更新
  const handleUpdateNote = async (e: React.FormEvent, id: number) => {
    e.preventDefault()

    const { error } = await supabase
      .from('notes')
      .update({ title: editTitle, content: editContent })
      .eq('id', id)

    if (error) {
      alert('更新失敗: ' + error.message)
    } else {
      setEditingNoteId(null)
      setEditTitle('')
      setEditContent('')
      fetchNotes()
    }
  }

  //ログアウト
  const handleLogout = async () => {
  const { error } = await supabase.auth.signOut()
  if (error) {
    alert('ログアウト失敗: ' + error.message)
  } else {
    window.location.href = '/login'
  }
}

  return (
    <>
    <Header onLogout={handleLogout} />
    <main className="p-4 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">メモ一覧</h1>

      <form
  onSubmit={(e) => {
    e.preventDefault()
    handleAddNote()
  }}
  className="space-y-2 mb-6"
>
  <input
  type="text"
  value={title}
  onChange={(e) => setTitle(e.target.value)}
  onKeyDown={(e) => {
    if (e.key === 'Enter') e.preventDefault()
  }}
  placeholder="タイトル（必須）"
  className="border p-2 w-full"
/>



  {titleError && <p className="text-red-500 text-sm">{titleError}</p>}

  <textarea
  value={content}
  onChange={(e) => setContent(e.target.value)}
  placeholder="本文（任意・100文字以内）"
  className="border p-2 w-full"
  rows={4}
/>
  {bodyError && <p className="text-red-500 text-sm">{bodyError}</p>}

  <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
    追加
  </button>
</form>

      <ul className="space-y-4">
        {notes.map((note) => (
          <li key={note.id} className="border p-4 rounded">
            {editingNoteId === note.id ? (
              <form onSubmit={(e) => handleUpdateNote(e, note.id)} className="space-y-2">
                <input
                  type="text"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  className="w-full border p-2"
                />
                <textarea
                  value={editContent}
                  onChange={(e) => setEditContent(e.target.value)}
                  className="w-full border p-2"
                />
                <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
                  更新
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setEditingNoteId(null)
                    setEditTitle('')
                    setEditContent('')
                  }}
                  className="ml-2 text-sm text-gray-500"
                >
                  キャンセル
                </button>
              </form>
            ) : (
              <>
                <h2 className="text-lg font-semibold">{note.title}</h2>
                <p className="text-gray-700 whitespace-pre-wrap">{note.content}</p>
                <div className="mt-2 space-x-2">
                  <button
                    onClick={() => startEditing(note)}
                    className="text-blue-500 text-sm"
                  >
                    編集
                  </button>
                  <button
                    onClick={() => handleDeleteNote(note.id)}
                    className="text-red-500 text-sm"
                  >
                    削除
                  </button>
                </div>
              </>
            )}
          </li>
        ))}
      </ul>
    </main>
    </>
  )
}