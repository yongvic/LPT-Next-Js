export default function HomePage() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-6">Bienvenue sur CHOCO-Land</h1>
        <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
          Rien que du succès
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-12">
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Performance</h3>
            <p className="text-gray-600"> Pour vous servisr quelques soit l'heure</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Sourire</h3>
            <p className="text-gray-600">Utilise les dernières technologies web et React.</p>
          </div>
          <div className="bg-white p-6 rounded-lg shadow-md border">
            <h3 className="text-lg font-semibold text-gray-900 mb-3">Responsive</h3>
            <p className="text-gray-600">Conçu pour fonctionner sur tous les appareils.</p>
          </div>
        </div>
      </div>
    </div>
  )
}
