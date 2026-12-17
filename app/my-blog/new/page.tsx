import Link from "next/link";
import { createPost } from "@/lib/blog";

export default function NewPostPage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl text-purple-600">Nouvel article</h1>

      <form action={createPost} className="flex flex-col gap-3 max-w-lg">
        <label htmlFor="title">Titre :</label>
        <input
          id="title"
          name="title"
          type="text"
          required
          className="border p-2"
        />

        <label htmlFor="content">Contenu :</label>
        <textarea
          id="content"
          name="content"
          rows={6}
          required
          className="border p-2"
        />

        <div className="flex gap-4">
          <button type="submit" className="border px-4 py-2">
            Publier
          </button>
          <Link href="/my-blog" className="underline self-center">
            Annuler
          </Link>
        </div>
      </form>
    </section>
  );
}
