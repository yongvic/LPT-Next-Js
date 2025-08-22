export default function Loading() {
  return (
    <div className="max-w-4xl mx-auto py-8">
      <h1 className="text-3xl font-bold mb-8">Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {[...Array(6)].map((_, i) => (
          <div key={i} className="block p-6 bg-white rounded-lg border border-gray-200 shadow-md dark:bg-gray-800 dark:border-gray-700">
            <div className="animate-pulse">
              <div className="h-8 bg-gray-200 rounded-md dark:bg-gray-700 w-3/4 mb-4"></div>
              <div className="h-4 bg-gray-200 rounded-md dark:bg-gray-700 w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded-md dark:bg-gray-700 w-full mb-2"></div>
              <div className="h-4 bg-gray-200 rounded-md dark:bg-gray-700 w-5/6"></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
