import Image from "next/image"

export default function Home() {

  <Home.png
  src="/studydev-hero.png"
  alt="Plataforma StudyDev"
  width={700}
  height={500}
  className="mx-auto rounded-2xl shadow-xl mt-8"
/>

  return (
    <main className="min-h-screen bg-gradient-to-r from-purple-700 to-blue-600 text-white">
      
      {/* NAVBAR */}
      <nav className="flex justify-between items-center p-6 max-w-6xl mx-auto">
        <h1 className="text-2xl font-bold">StudyDev 🚀</h1>

        <div className="space-x-6 hidden md:flex">
          <a href="#home" className="hover:text-gray-200">Home</a>
          <a href="#sobre" className="hover:text-gray-200">Sobre</a>
          <a href="#recursos" className="hover:text-gray-200">Recursos</a>
          <a href="#contato" className="hover:text-gray-200">Contato</a>
          <a href="/login" className="bg-white text-purple-700 px-4 py-2 rounded-lg font-semibold hover:bg-gray-200">
            Login
          </a>
        </div>
      </nav>

      {/* HERO */}
      <section id="home" className="text-center mt-20 px-6">
        <h2 className="text-4xl font-bold mb-6">
          Organize seus estudos de programação em um só lugar
        </h2>

        <p className="mb-8 text-lg">
          Crie seu roadmap personalizado com links do YouTube e domine sua stack.
        </p>

        <button className="bg-white text-purple-700 px-6 py-3 rounded-xl font-bold hover:bg-gray-200">
          Cadastrar Email
        </button>
      </section>

      {/* SOBRE */}
      <section id="sobre" className="mt-32 text-center px-6">
        <h3 className="text-3xl font-bold mb-6">Sobre</h3>
        <p>
          O StudyDev ajuda desenvolvedores a criarem um plano de estudos estratégico,
          organizado e focado em resultados reais.
        </p>
      </section>

      {/* RECURSOS */}
      <section id="recursos" className="mt-32 text-center px-6">
        <h3 className="text-3xl font-bold mb-6">Recursos</h3>
        <p>✔️ Roadmap personalizado</p>
        <p>✔️ Links organizados do YouTube</p>
        <p>✔️ Controle de progresso</p>
      </section>

      {/* CONTATO */}
      <section id="contato" className="mt-32 text-center px-6 pb-20">
        <h3 className="text-3xl font-bold mb-6">Contato</h3>
        <p>contato@studydev.com</p>
      </section>

    </main>
  );
}
