import { Suspense } from "react";
import Link from "next/link";
import { deletePost, getPosts } from "@/lib/blog";
import { connection } from "next/server";

export const instant = false;

async function PostsList() {
  await connection();
  let posts: Awaited<ReturnType<typeof getPosts>>;

  try {
    posts = await getPosts();
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }

  if (posts.length === 0) {
    return <p>Aucun article pour le moment.</p>;
  }

  return (
    <ul className="list-disc list-inside space-y-2">
      {posts.map((post) => (
        <li key={post.id}>
          <Link href={`/my-blog/${post.id}`} className="underline font-medium">
            {post.title}
          </Link>
          <Link href={`/my-blog/edit/${post.id}`} className="ml-3 underline">
            Modifier
          </Link>
          <form action={deletePost.bind(null, post.id)} className="inline ml-3">
            <button type="submit">Supprimer</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function BlogPage() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-purple-600">Blog</h1>
        <Link
          href="/my-blog/new"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Nouvel article
        </Link>
      </div>

      <Suspense fallback={<p>Chargement des articles...</p>}>
        <PostsList />
      </Suspense>
    </section>
  );
}
