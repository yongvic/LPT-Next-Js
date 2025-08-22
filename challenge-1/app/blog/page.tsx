import Link from 'next/link';
import Image from 'next/image';
import { posts } from '@/lib/posts';

async function getPosts() {
  // Simulate async operation if needed, or just return the local data
  return posts;
}

export default async function BlogPage() {
  const postsData = await getPosts();
  return (
    <div className="max-w-6xl mx-auto py-8 px-4">
      <h1 className="text-4xl font-bold mb-10 text-center">Travel Blog</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {postsData.map((post) => (
          <Link href={`/blog/${post.id}`} key={post.id} className="group block bg-white dark:bg-gray-800 rounded-lg shadow-lg overflow-hidden hover:shadow-2xl transition-shadow duration-300">
            <div className="relative w-full h-48">
              <Image
                src={post.imageUrl}
                alt={`Image for ${post.title}`}
                layout="fill"
                objectFit="cover"
                className="transition-transform duration-300 group-hover:scale-105"
              />
            </div>
            <div className="p-6">
              <h2 className="mb-2 text-2xl font-bold tracking-tight text-gray-900 dark:text-white">{post.title}</h2>
              <p className="font-normal text-gray-700 dark:text-gray-400">{post.body.substring(0, 100)}...</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
