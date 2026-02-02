"use client"

import { useState, useEffect } from "react"

type Materia = {
  nome: string
  progresso: number
}

export default function Dashboard() {
  const [mounted, setMounted] = useState(false) // 👈 controla hidratação
  const [novaMateria, setNovaMateria] = useState("")
  const [materias, setMaterias] = useState<Materia[]>([])

  // ✅ Só roda no cliente
  useEffect(() => {
    setMounted(true)
    const dadosSalvos = localStorage.getItem("materiasStudyDev")
    if (dadosSalvos) {
      setMaterias(JSON.parse(dadosSalvos))
    }
  }, [])

  // 🔹 Salvar alterações
  useEffect(() => {
    if (mounted) {
      localStorage.setItem("materiasStudyDev", JSON.stringify(materias))
    }
  }, [materias, mounted])

  function adicionarMateria() {
    if (novaMateria.trim() === "") return
    setMaterias([...materias, { nome: novaMateria, progresso: 0 }])
    setNovaMateria("")
  }

  function aumentarProgresso(index: number) {
    setMaterias((lista) =>
      lista.map((m, i) =>
        i === index && m.progresso < 100
          ? { ...m, progresso: m.progresso + 10 }
          : m
      )
    )
  }

  // 👇 Evita renderizar conteúdo diferente do servidor
  if (!mounted) {
    return (
      <main className="min-h-screen bg-gray-100 p-6">
        <h1 className="text-3xl font-bold">📊 StudyDev Dashboard</h1>
      </main>
    )
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6">
      <h1 className="text-3xl font-bold mb-6">📊 StudyDev Dashboard</h1>

      <div className="bg-white p-5 rounded-2xl shadow mb-6">
        <h2 className="text-xl font-semibold mb-3">Adicionar nova matéria</h2>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="Ex: Java, Swift, Redes..."
            value={novaMateria}
            onChange={(e) => setNovaMateria(e.target.value)}
            className="flex-1 p-2 border rounded-lg"
          />
          <button
            onClick={adicionarMateria}
            className="bg-black text-white px-4 py-2 rounded-lg"
          >
            Adicionar
          </button>
        </div>
      </div>

      <div className="bg-white p-5 rounded-2xl shadow">
        <h2 className="text-xl font-semibold mb-3">📚 Suas Matérias</h2>

        {materias.length === 0 ? (
          <p className="text-gray-500">Nenhuma matéria adicionada ainda.</p>
        ) : (
          <ul className="space-y-4">
            {materias.map((materia, index) => (
              <li key={index} className="bg-gray-100 p-4 rounded-xl">
                <div className="flex justify-between items-center mb-2">
                  <span className="font-medium">{materia.nome}</span>
                  <span className="text-sm text-gray-600">
                    {materia.progresso}%
                  </span>
                </div>

                <div className="w-full bg-gray-300 rounded-full h-3 mb-2">
                  <div
                    className="bg-green-500 h-3 rounded-full"
                    style={{ width: `${materia.progresso}%` }}
                  />
                </div>

                <button
                  onClick={() => aumentarProgresso(index)}
                  className="text-sm bg-black text-white px-3 py-1 rounded-lg"
                >
                  Estudei hoje +10%
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>
    </main>
  )
}
