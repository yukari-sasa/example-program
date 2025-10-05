'use client'
import React from 'react'
import { supabase } from '@/utils/supabaseClient'

export default function Header() {
  const handleLogout = async () => {
    const confirmed = window.confirm('本当にログアウトしますか？')
    if (!confirmed) return

    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('ログアウト失敗: ' + error.message)
    } else {
      window.location.href = '/login'
    }
  }

  return (
    <header style={{ display: 'flex', justifyContent: 'space-between', padding: '1rem' }}>
      <h1>メモアプリ</h1>
      <button onClick={handleLogout}>ログアウト</button>
    </header>
  )
}