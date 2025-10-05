'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/utils/supabaseClient'

export default function AuthCallbackPage() {
  const router = useRouter()

  useEffect(() => {
    const checkSession = async () => {
      const { data, error } = await supabase.auth.getSession()
      if (error || !data.session) {
        alert('ログインに失敗しました')
        router.push('/login')
      } else {
        router.push('/notes') // ログイン成功 → メモ一覧へ
      }
    }

    checkSession()
  }, [router])

  return (
    <main className="p-4 text-center">
      <p>ログイン処理中です...</p>
    </main>
  )
}