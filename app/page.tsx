export default function Home() {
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
        {/* Imagem */}
        <img
          src="/hero.png"
          alt="Imagem principal StudyDev"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/70"></div>

        {/* Conteúdo */}
        <div className="relative z-10 px-6 max-w-4xl">

          {/* ✅ QUALIDADES */}
          <div className="flex justify-center gap-6 mb-6 text-sm md:text-base text-gray-200 flex-wrap">
            <span className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              Conteúdo filtrado
            </span>

            <span className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              Evolução guiada
            </span>

            <span className="flex items-center gap-2">
              <span className="text-green-400 text-xl">✓</span>
              Clareza diária do próximo passo
            </span>
          </div>

          <h2 className="text-5xl md:text-6xl font-bold mb-6">
            Domine programação com clareza e direção.
          </h2>

          <p className="text-xl text-gray-300 mb-8">
            Crie roadmaps personalizados com vídeos do YouTube organizados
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
        <h3 className="text-4xl font-bold mb-6">Sobre a Plataforma</h3>
        <p className="max-w-3xl mx-auto text-gray-300 text-lg">
          O StudyDev foi criado para acabar com a sensação de estudar perdido.
          Aqui você tem direção, foco e clareza diária sobre o que estudar.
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
              Apenas o que realmente importa para sua evolução.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">Evolução Guiada</h4>
            <p className="text-gray-300">
              Você sempre sabe qual é o próximo passo.
            </p>
          </div>

          <div>
            <h4 className="text-2xl font-semibold mb-4">Clareza Diária</h4>
            <p className="text-gray-300">
              Estude com foco e sem ansiedade.
            </p>
          </div>
        </div>
      </section>

      {/* PLANOS */}
      <section className="py-32 bg-black text-center px-6">
        <h3 className="text-4xl font-bold mb-12">Escolha seu Plano</h3>

        <div className="grid md:grid-cols-2 gap-12 max-w-4xl mx-auto">

          <div className="bg-gradient-to-br from-purple-800 to-blue-800 p-10 rounded-2xl">
            <h4 className="text-2xl font-semibold mb-4">Plano Mensal</h4>
            <p className="text-4xl font-bold mb-6">R$ 19,99</p>
            <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold">
              Assinar Mensal
            </button>
          </div>

          <div className="bg-gradient-to-br from-blue-800 to-purple-800 p-10 rounded-2xl border border-purple-400">
            <h4 className="text-2xl font-semibold mb-4">Plano Anual</h4>
            <p className="text-4xl font-bold mb-2">R$ 199,00</p>
            <p className="text-green-400 mb-6">Economize 2 meses</p>
            <button className="bg-white text-black px-6 py-3 rounded-lg font-semibold">
              Assinar Anual
            </button>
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
          danielly.v@hotmail.com
        </p>
       <div className="flex justify-center mb-8">
  <a
    href="https://instagram.com/techdanicode"
    target="_blank"
    rel="noopener noreferrer"
    className="text-gray-300 hover:text-purple-400 transition text-lg"
  >
    Instagram · @techdanicode
  </a>
</div>

        <p className="text-gray-600 text-sm">
          © 2026 StudyDev - Desenvolvido por TDC
        </p>
      </footer>

    </div>
  );
}
