import Image from 'next/image';
import { posts } from '@/lib/posts';
import { notFound } from 'next/navigation';

async function getPost(id: string) {
  const post = posts.find((post) => post.id === id);
  if (!post) {
    return notFound();
  }
  return post;
}

export default async function PostPage({ params }: { params: { id: string } }) {
  const post = await getPost(params.id);
  return (
    <article className="max-w-4xl mx-auto py-8 px-4">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 text-center">{post.title}</h1>
      <div className="relative w-full h-96 mb-8">
        <Image
          src={post.imageUrl}
          alt={`Image for ${post.title}`}
          layout="fill"
          objectFit="cover"
          className="rounded-lg shadow-lg"
        />
      </div>
      <div className="prose prose-lg dark:prose-invert max-w-none mx-auto">
        <p>{post.body}</p>
      </div>
    </article>
  );
}
