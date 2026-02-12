import Image from "next/image";

export default function Home() {
  return (
    <main className="relative h-screen w-full text-white">

      {/* IMAGEM DE FUNDO FULL */}
      <Image
        src="/Home.png"
        alt="StudyDev"
        fill
        priority
        className="object-cover"
      />

      {/* OVERLAY ESCURO PROFISSIONAL */}
      <div className="absolute inset-0 bg-black/60" />

      {/* CONTEÚDO CENTRAL */}
      <div className="relative z-10 flex flex-col items-center justify-center h-full text-center px-6">

        <h1 className="text-5xl md:text-6xl font-bold mb-6">
          Plataforma que vai mudar o seu jeito de estudar
          <br />
          <span className="text-purple-400">Desenvolvido pela TDC</span>
        </h1>

        <p className="max-w-2xl text-lg mb-8 text-gray-200">
          Crie roadmaps personalizados com links do YouTube,
          acompanhe sua evolução e saiba exatamente o que estudar.
        </p>

        <div className="flex gap-6">
          <a
            href="/login"
            className="bg-purple-600 px-8 py-4 rounded-xl font-semibold hover:scale-105 transition"
          >
            Criar Conta
          </a>

          <a
            href="/dashboard"
            className="border border-white px-8 py-4 rounded-xl hover:bg-white hover:text-black transition"
          >
            Entrar
          </a>
        </div>

      </div>
    </main>
  );
}
