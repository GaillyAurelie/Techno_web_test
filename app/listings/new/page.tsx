import Link from "next/link";
import { createAnnonce } from "@/lib/listing";

export default function NewAnnoncePage() {
  return (
    <section className="space-y-4">
      <h1 className="text-2xl text-purple-600">Nouvelle annonce</h1>

      <form action={createAnnonce} className="flex flex-col gap-3 max-w-lg">
        <label htmlFor="title">Titre :</label>
        <input
          id="title"
          name="title"
          type="text"
          required
          className="border p-2"
        />
        <label htmlFor="description">Contenu :</label>
        <textarea
          id="description"
          name="description"
          rows={6}
          required
          className="border p-2"
        />
        <label className="flex flex-col gap-1">
          Prix
          <input
            type="number"
            name="price"
            min={1}
            required
            className="rounded border p-2"
          />
        </label>
        <label className="flex flex-col gap-1">
          Date de publication
          <input
            type="datetime-local"
            name="date"
            required
            className="rounded border p-2"
          />
        </label>

        <div className="flex gap-4">
          <button type="submit" className="border px-4 py-2">
            Publier
          </button>
          <Link href="/listings" className="underline self-center">
            Annuler
          </Link>
        </div>
      </form>
    </section>
  );
}
