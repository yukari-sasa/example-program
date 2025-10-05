'use client'

import { useEffect, useState } from 'react'
import supabase from '../lib/supabaseClient'

export default function TestPage() {
  const [notes, setNotes] = useState([])

  useEffect(() => {
    const fetchNotes = async () => {
      const { data, error } = await supabase.from('notes').select('*')
      if (error) {
        console.error('取得エラー:', error)
      } else {
        setNotes(data)
      }
    }

    fetchNotes()
  }, [])

  return (
    <main>
      <h1>メモ一覧</h1>
      <ul>
        {notes.map(note => (
          <li key={note.id}>
            <strong>{note.title}</strong>: {note.content}
          </li>
        ))}
      </ul>
      <form
  onSubmit={async (e) => {
    e.preventDefault()
    const formData = new FormData(e.currentTarget)
    const title = formData.get('title') as string
    const content = formData.get('content') as string

    const { error } = await supabase.from('notes').insert([{ title, content }])
    if (error) {
      console.error('追加エラー:', error)
    } else {
      alert('メモを追加しました！')
      location.reload()
    }
  }}
>
  <h2>メモ追加</h2>
  <input name="title" placeholder="タイトル" required />
  <br />
  <textarea name="content" placeholder="内容" required />
  <br />
  <button type="submit">追加</button>
</form>
    </main>
  )
}