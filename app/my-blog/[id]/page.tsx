import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost } from "@/lib/blog";
import { connection } from "next/server";

export const instant = false;

type BlogPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function BlogPostPage(props: BlogPostPageProps) {
  const { id } = await props.params;
  await connection();
  let post: Awaited<ReturnType<typeof getPost>>;

  try {
    post = await getPost(id);
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }
  if (!post) {
    notFound();
  }

  return (
    <article className="space-y-4">
      <h1 className="text-2xl text-purple-600">{post.title}</h1>
      <p className="whitespace-pre-wrap">{post.content}</p>

      <div className="flex gap-4">
        <Link href={`/my-blog/edit/${post.id}`} className="underline">
          Modifier
        </Link>
        <Link href="/my-blog" className="underline">
          Retour aux articles
        </Link>
      </div>
    </article>
  );
}
