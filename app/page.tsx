export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100">
      <div className="bg-white p-10 rounded-2xl shadow-md text-center">
        <h1 className="text-3xl font-bold mb-4">Studydev 🚀</h1>
        <p className="text-gray-600">
          Organize seus estudos de programação em um só lugar.
        </p>
        <button className="mt-6 bg-black text-white px-6 py-2 rounded-xl">
          Começar
        </button>
      </div>
    </main>
  );
}
