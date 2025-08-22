import Link from "next/link";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-screen">
      <aside className="w-64 bg-gray-50 dark:bg-gray-900 p-6 border-r border-gray-200 dark:border-gray-800">
        <h2 className="text-2xl font-bold mb-8">Dashboard</h2>
        <nav className="flex flex-col space-y-4">
          <Link href="/dashboard" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
            Accueil
          </Link>
          <Link href="/blog" className="text-gray-700 dark:text-gray-300 hover:text-black dark:hover:text-white">
            Blog
          </Link>
          {/* Add more dashboard links here */}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        {children}
      </main>
    </div>
  );
}
