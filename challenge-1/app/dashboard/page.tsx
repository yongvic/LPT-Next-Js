import Link from 'next/link';
import { posts } from '@/lib/posts';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

export default function DashboardPage() {
  const totalPosts = posts.length;

  return (
    <div>
      <h1 className="text-3xl font-bold mb-8">Tableau de Bord</h1>
      
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-8">
        <Card>
          <CardHeader>
            <CardTitle>Total des Articles</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{totalPosts}</p>
          </CardContent>
        </Card>
        {/* Add more stat cards here */}
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4">Articles Récents</h2>
        <div className="space-y-4">
          {posts.slice(0, 3).map((post) => (
            <Card key={post.id}>
              <CardContent className="p-4 flex justify-between items-center">
                <div>
                  <h3 className="font-semibold">{post.title}</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">ID: {post.id}</p>
                </div>
                <Button asChild>
                  <Link href={`/blog/${post.id}`}>Voir</Link>
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
