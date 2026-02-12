import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-gradient-to-r from-purple-700 to-blue-600 text-white min-h-screen">

      {/* NAVBAR */}
      <nav className="flex justify-between items-center px-10 py-6">
        <h1 className="text-2xl font-bold">StudyDev</h1>

        <div className="space-x-6 hidden md:flex">
          <a href="#recursos" className="hover:text-gray-200">Recursos</a>
          <a href="#sobre" className="hover:text-gray-200">Sobre</a>
          <a href="#contato" className="hover:text-gray-200">Contato</a>
          <a href="/login" className="bg-white text-purple-700 px-4 py-2 rounded-lg font-semibold hover:opacity-90">
            Login
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section className="flex flex-col md:flex-row items-center justify-between px-10 py-20 gap-10">

        <div className="max-w-xl">
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
            Organize seus estudos <br />
            <span className="text-yellow-300">como uma desenvolvedora profissional</span>
          </h2>

          <p className="mb-6 text-lg text-gray-100">
            Crie roadmaps personalizados com links do YouTube,
            acompanhe sua evolução e saiba exatamente o que estudar.
          </p>

          <div className="flex gap-4">
            <a
              href="/dashboard"
              className="bg-white text-purple-700 px-6 py-3 rounded-xl font-semibold hover:scale-105 transition"
            >
              Começar Agora
            </a>

            <a
              href="#recursos"
              className="border border-white px-6 py-3 rounded-xl hover:bg-white hover:text-purple-700 transition"
            >
              Ver Recursos
            </a>
          </div>
        </div>

        {/* IMAGEM HERO */}
        <div className="rounded-2xl overflow-hidden shadow-2xl">
          <Image
            src="/Home.png"
            alt="Plataforma StudyDev"
            width={700}
            height={500}
            className="rounded-2xl"
          />
        </div>

      </section>

      {/* RECURSOS */}
      <section id="recursos" className="bg-white text-gray-900 py-20 px-10">
        <h3 className="text-3xl font-bold text-center mb-12">
          Recursos da Plataforma
        </h3>

        <div className="grid md:grid-cols-3 gap-10 text-center">
          <div className="p-6 shadow-lg rounded-xl">
            <h4 className="text-xl font-semibold mb-3">Roadmaps Inteligentes</h4>
            <p>
              Monte trilhas de estudo organizadas por stack e nível.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <h4 className="text-xl font-semibold mb-3">Links Curados</h4>
            <p>
              Conteúdo filtrado do YouTube e materiais estratégicos.
            </p>
          </div>

          <div className="p-6 shadow-lg rounded-xl">
            <h4 className="text-xl font-semibold mb-3">Evolução Guiada</h4>
            <p>
              Saiba sempre qual é o próximo passo da sua jornada dev.
            </p>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="text-center py-20 px-10">
        <h3 className="text-3xl font-bold mb-6">
          Chega de estudar sem direção.
        </h3>

        <a
          href="/dashboard"
          className="bg-yellow-400 text-purple-900 px-8 py-4 rounded-xl font-bold text-lg hover:scale-105 transition"
        >
          Criar Meu Roadmap
        </a>
      </section>

      {/* FOOTER */}
      <footer id="contato" className="bg-purple-900 text-center py-8">
        <p>© 2026 StudyDev - Desenvolvido por TechDanicode</p>
        <p className="text-sm mt-2">danielly.v@hotmail.com</p>
      </footer>

    </main>
  );
}
