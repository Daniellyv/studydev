import Image from "next/image"

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-900 via-indigo-900 to-blue-900 text-white">

      {/* NAVBAR */}
      <header className="flex justify-between items-center px-8 py-6">
        <h1 className="text-2xl font-bold">
          <span className="text-white">Study</span>
          <span className="text-purple-400">Dev</span>
        </h1>

        <nav className="space-x-6 hidden md:flex">
          <a href="#recursos" className="hover:text-purple-300">Recursos</a>
          <a href="#contato" className="hover:text-purple-300">Contato</a>
          <button className="bg-purple-600 px-4 py-2 rounded-xl hover:bg-purple-500 transition">
            Login
          </button>
        </nav>
      </header>

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-8 md:px-20 mt-20">

        {/* TEXTO */}
        <div className="max-w-xl">
          <h2 className="text-5xl font-extrabold leading-tight">
            Organize seus estudos
            <span className="block text-purple-400">
              como uma dev de alto nível 🚀
            </span>
          </h2>

          <p className="mt-6 text-lg text-gray-300">
            Crie roadmaps personalizados com links do YouTube,
            organize sua stack e acompanhe sua evolução
            em um só lugar.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-purple-600 px-6 py-3 rounded-2xl font-semibold hover:bg-purple-500 transition shadow-lg">
              Começar Agora
            </button>

            <button className="border border-purple-400 px-6 py-3 rounded-2xl font-semibold hover:bg-purple-800 transition">
              Ver Recursos
            </button>
          </div>
        </div>

        {/* IMAGEM */}
        <div className="mt-12 md:mt-0">
          <Image
            src="/studydev-hero.png"
            alt="Plataforma StudyDev"
            width={600}
            height={500}
            className="rounded-3xl shadow-2xl"
          />
        </div>

      </section>

      {/* RECURSOS */}
      <section id="recursos" className="mt-32 px-8 md:px-20 text-center">
        <h3 className="text-3xl font-bold mb-10">Recursos</h3>

        <div className="grid md:grid-cols-3 gap-8">

          <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg">
            <h4 className="text-xl font-semibold mb-4">Roadmap Inteligente</h4>
            <p className="text-gray-300">
              Monte seu plano de estudos por tecnologia e nível.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg">
            <h4 className="text-xl font-semibold mb-4">Links Organizados</h4>
            <p className="text-gray-300">
              Adicione vídeos do YouTube organizados por assunto.
            </p>
          </div>

          <div className="bg-white/10 p-8 rounded-2xl backdrop-blur-lg">
            <h4 className="text-xl font-semibold mb-4">Controle de Progresso</h4>
            <p className="text-gray-300">
              Acompanhe sua evolução e domine sua stack.
            </p>
          </div>

        </div>
      </section>

      {/* CONTATO */}
      <section id="contato" className="mt-32 pb-20 text-center">
        <h3 className="text-3xl font-bold mb-6">Contato</h3>
        <p className="text-gray-400">contato@studydev.com</p>
      </section>

    </main>
  )
}
