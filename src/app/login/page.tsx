'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'

//google github外部ログイン
import { supabase } from '@/utils/supabaseClient'

const handleOAuthLogin = async (provider: 'google' | 'github') => {
  await supabase.auth.signInWithOAuth({
    provider,
    options: {
      redirectTo: `${location.origin}/auth/callback`,
    },
  })
}

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const router = useRouter()

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      alert('ログイン失敗: ' + error.message)
    } else {
      router.push('/notes') // ログイン成功 → メモ一覧へ
    }
  }

  return (
  <main className="p-4 max-w-md mx-auto">
    <h1 className="text-xl font-bold mb-4">ログイン</h1>

    <form onSubmit={handleLogin} className="space-y-4">
      <input
        type="email"
        placeholder="メールアドレス"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        className="w-full border p-2"
      />
      <input
        type="password"
        placeholder="パスワード"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        className="w-full border p-2"
      />
      <button type="submit" className="bg-blue-500 text-white px-4 py-2 rounded">
        メールでログイン
      </button>
    </form>


    <hr className="my-4" />

    {/* Googleログインボタン */}
    <div className="flex flex-col gap-4">
  <button onClick={() => handleOAuthLogin('google')}>Googleでログイン</button>
  <button onClick={() => handleOAuthLogin('github')}>GitHubでログイン</button>
</div>

    <div className="mt-4 text-sm text-center">
      アカウントをお持ちでない方は{' '}
      <a href="/register" className="text-blue-500 underline">
        新規登録はこちら
      </a>
    </div>
  </main>
)

}