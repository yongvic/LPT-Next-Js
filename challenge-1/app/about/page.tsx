export default function AboutPage() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-6">À propos de nous</h1>
      <div className="prose prose-lg max-w-none">
        <p className="text-gray-700 mb-6">
          Nous sommes une équipe passionnée de développeurs qui créent des applications web modernes et performantes.
          Notre mission est de fournir des solutions technologiques innovantes qui répondent aux besoins de nos
          utilisateurs.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">Notre vision</h2>
        <p className="text-gray-700 mb-6">
          Nous croyons en la puissance de la technologie pour transformer les idées en réalité. Chaque projet que nous
          entreprenons est une opportunité de repousser les limites de ce qui est possible.
        </p>

        <h2 className="text-2xl font-semibold text-gray-900 mb-4 mt-8">Nos valeurs</h2>
        <ul className="list-disc list-inside text-gray-700 space-y-2">
          <li>Innovation constante et recherche d'excellence</li>
          <li>Collaboration et travail d'équipe</li>
          <li>Respect de nos utilisateurs et de leurs besoins</li>
          <li>Transparence dans tous nos processus</li>
        </ul>

        <div className="bg-blue-50 p-6 rounded-lg mt-8">
          <h3 className="text-lg font-semibold text-blue-900 mb-2">Rejoignez-nous</h3>
          <p className="text-blue-800">
            Vous partagez notre vision ? N'hésitez pas à nous contacter pour découvrir comment nous pouvons collaborer
            ensemble.
          </p>
        </div>
      </div>
    </div>
  )
}
