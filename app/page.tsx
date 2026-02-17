export default function Home() 
  return (
    <div className="bg-black text-white scroll-smooth">

      {/* NAVBAR */}
      <header className="fixed w-full z-50 bg-black/70 backdrop-blur-md">
        <div className="max-w-7xl mx-auto flex justify-between items-center px-6 py-4">
          <h1 className="text-2xl font-bold text-purple-400">StudyDev</h1>

          <nav className="hidden md:flex gap-8 text-sm">
            <a href="#home" className="hover:text-purple-400">Home</a>
            <a href="#sobre" className="hover:text-purple-400">Sobre</a>
            <a href="#recursos" className="hover:text-purple-400">Recursos</a>
            <a href="#contato" className="hover:text-purple-400">Contato</a>
          </nav>

          <div className="flex gap-4">
            <button className="border border-white px-4 py-2 rounded-lg hover:bg-white hover:text-black transition">
              Entrar
            </button>
            <button className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700 transition">
              Criar Conta
            </button>
          </div>
        </div>
      </header>

      {/* HERO */}
      <section
        id="home"
        className="relative h-screen flex items-center justify-center text-center"
      >
        {/* IMAGEM HERO */}
        <img
          src="/hero.png"
          alt="StudyDev"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* OVERLAY */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* CONTEÚDO */}
        <div className="relative z-10 px-6 max-w-4xl">

          {/* 3 QUALIDADES */}
          <div className="flex flex-wrap justify-center gap-6 mb-10 text-sm uppercase tracking-wide text-purple-300">
            <span>✔ Conteúdo filtrado</span>
            <span>✔ Evolução guiada</span>
            <span>✔ Clareza diária do próximo passo</span>
          </div>

          <h2 className="text-5xl font-bold mb-6">
            Domine programação com clareza e direção.
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            Crie roadmaps personalizados com conteúdos organizados
            estrategicamente para acelerar seu aprendizado.
          </p>

          <div className="flex justify-center gap-4">
            <button className="bg-purple-600 px-8 py-4 rounded-xl text-lg hover:bg-purple-700 transition">
              Criar Conta
            </button>
            <button className="border border-white px-8 py-4 rounded-xl text-lg hover:bg-white hover:text-black transition">
              Entrar
            </button>
          </div>
        </div>
      </section>

      {/* SOBRE */}
      <section
        id="sobre"
        className="py-32 bg-gradient-to-r from-purple-900 to-blue-900 text-center px-6"
      >
        <h3 className="text-4xl font-bold mb-6">Sobre o StudyDev</h3>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg">
          O StudyDev existe para acabar com a sensação de estar estudando sem rumo.
          Aqui você sempre sabe qual é o próximo passo.
        </p>
      </section>

      {/* RECURSOS */}
      <section
        id="recursos"
        className="py-32 bg-gradient-to-r from-blue-900 to-purple-900 text-center px-6"
      >
        <h3 className="text-4xl font-bold mb-12">Recursos</h3>

        <div className="grid md:grid-cols-3 gap-12 max-w-6xl mx-auto">
          <div>
            <h4 className="text-2xl font-semibold mb-4">Conteúdo Filtrado</h4>
            <p className="text-gray-300">
              Apenas o que realmente importa para seu objetivo.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">Evolução Guiada</h4>
            <p className="text-gray-300">
              Caminho claro do iniciante ao avançado.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">Clareza Diária</h4>
            <p className="text-gray-300">
              Você sempre sabe o que estudar hoje.
            </p>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer
        id="contato"
        className="py-20 bg-black text-center px-6"
      >
        <h3 className="text-3xl font-bold mb-6">Contato</h3>

        <p className="text-gray-400 mb-6">
          studydev.app@gmail.com
        </p>

        <div className="flex justify-center gap-8 mb-8">
          <a
            href="https://instagram.com/techdanicode"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-purple-400"
          >
            Instagram @techdanicode
          </a>
        </div>

        <p className="text-gray-600 text-sm">
          © 2026 StudyDev — Desenvolvido por TechDaniCode
        </p>
      </footer>

    </div>
  );
}
