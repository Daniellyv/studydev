export default function Register() {
  return (
    <div className="min-h-screen bg-black text-white flex flex-col items-center justify-center px-6">

      {/* TÍTULO */}
      <h1 className="text-4xl font-bold mb-10">
        Escolha seu Plano
      </h1>

      <div className="grid md:grid-cols-2 gap-8 max-w-4xl w-full">

        {/* PLANO BÁSICO MENSAL */}
        <div className="border border-purple-500 rounded-2xl p-8 text-center">
          <h2 className="text-2xl font-semibold mb-2">
            Básico Mensal
          </h2>

          <p className="text-gray-400 mb-4">
            Ideal para começar
          </p>

          <p className="text-3xl font-bold mb-6">
            R$ 29,99 <span className="text-base font-normal">/ mês</span>
          </p>

          <button className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700 transition">
            Escolher plano
          </button>
        </div>

        {/* PLANO ANUAL COM DESCONTO */}
        <div className="border-2 border-purple-600 rounded-2xl p-8 text-center relative">

          {/* DESTAQUE */}
          <span className="absolute -top-4 left-1/2 -translate-x-1/2 bg-purple-600 px-4 py-1 rounded-full text-sm font-semibold">
            2 meses grátis
          </span>

          <h2 className="text-2xl font-semibold mb-2">
            Plano Anual
          </h2>

          <p className="text-gray-400 mb-4">
            Pague 10 meses e use 12
          </p>

          <p className="text-3xl font-bold mb-2">
            R$ 299,90
          </p>

          <p className="text-sm text-gray-400 mb-6">
            equivalente a R$ 24,99 / mês
          </p>

          <button className="bg-purple-600 px-6 py-3 rounded-xl hover:bg-purple-700 transition">
            Escolher plano
          </button>
        </div>

      </div>
    </div>
  );
}
