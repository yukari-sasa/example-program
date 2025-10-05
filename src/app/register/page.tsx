'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

//google github外部ログイン
import supabase from '@/lib/supabaseClient'

const handleOAuthLogin = async () => {
  await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${location.origin}/auth/callback`,
    },
  })
}

export default function RegisterPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signUp({ email, password })
    if (error) {
      alert('登録失敗: ' + error.message)
    } else {
      alert('登録成功！ログイン画面へ移動します')
      router.push('/login')
    }
  }

  return (
    <main className="p-4 max-w-md mx-auto">
      <h1 className="text-xl font-bold mb-4">新規登録</h1>
      <form onSubmit={handleRegister} className="space-y-4">
        <input
          type="email"
          placeholder="メールアドレス"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border p-2"
        />
        <input
          type="password"
          placeholder="パスワード"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border p-2"
        />
        <button type="submit" className="bg-green-500 text-white px-4 py-2 rounded">
          登録
        </button>
      </form>
    </main>
  )
}