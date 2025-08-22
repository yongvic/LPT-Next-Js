'use client';

export default function Error({ error, reset }: { error: Error; reset: () => void; }) {
  return (
    <div className="max-w-2xl mx-auto py-8 text-center">
      <h2 className="text-2xl font-bold mb-4">Oups, aticle indisponible, veuillez rechager la page</h2>
      <p className="mb-4">{error.message}</p>
      <button
        onClick={() => reset()}
        className="bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded"
      >
        Merci
      </button>
    </div>
  );
}
