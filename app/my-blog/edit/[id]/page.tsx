import Link from "next/link";
import { notFound } from "next/navigation";
import { editPost, getPost } from "@/lib/blog";
import { connection } from "next/server";

export const instant = false;

type EditPostPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditPostPage(props: EditPostPageProps) {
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
    <section className="space-y-4">
      <h1 className="text-2xl text-purple-600">Modifier l&apos;article</h1>

      <form action={editPost} className="flex flex-col gap-3 max-w-lg">
        <input type="hidden" name="id" value={post.id} />

        <label htmlFor="title">Titre :</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={post.title}
          required
          className="border p-2"
        />

        <label htmlFor="content">Contenu :</label>
        <textarea
          id="content"
          name="content"
          rows={6}
          defaultValue={post.content}
          required
          className="border p-2"
        />

        <div className="flex gap-4">
          <button type="submit" className="border px-4 py-2">
            Enregistrer
          </button>
          <Link href={`/my-blog/${post.id}`} className="underline self-center">
            Annuler
          </Link>
        </div>
      </form>
    </section>
  );
}
