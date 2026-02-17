'use client'

import { useState, type FormEvent } from 'react'
import { useRouter } from 'next/navigation'

export default function Login() {
  const router = useRouter()

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')

  async function handleRegister(e: FormEvent) {
    e.preventDefault()

    // TEMPORÁRIO — Supabase será conectado depois
    if (!email || !password) {
      alert('Preencha email e senha')
      return
    }

    alert('Conta criada! (simulação)')
    router.push('/login')
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-black text-white">
      <form
        onSubmit={handleRegister}
        className="flex flex-col gap-4 w-80 bg-zinc-900 p-6 rounded-xl"
      >
        <h1 className="text-2xl font-bold text-center">
          Login
        </h1>

        <input
          type="email"
          placeholder="Email"
          className="border border-zinc-700 bg-black p-2 rounded"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Senha"
          className="border border-zinc-700 bg-black p-2 rounded"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          type="submit"
          className="bg-purple-600 hover:bg-purple-700 transition p-2 rounded font-semibold"
        >
          Entrar
        </button>
      </form>
    </div>
  )
}
