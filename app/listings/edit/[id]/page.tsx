import Link from "next/link";
import { notFound } from "next/navigation";
import { editAnnonce, getAnnonce } from "@/lib/listing";
import { connection } from "next/server";

export const instant = false;

type EditAnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function EditAnnoncePage(props: EditAnnoncePageProps) {
  const { id } = await props.params;
  await connection();
  let annonce: Awaited<ReturnType<typeof getAnnonce>>;

  try {
    annonce = await getAnnonce(id);
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }

  if (!annonce) {
    notFound();
  }

  return (
    <section className="space-y-4">
      <h1 className="text-2xl text-purple-600">Modifier l&apos;annonce</h1>

      <form action={editAnnonce} className="flex flex-col gap-3 max-w-lg">
        <input type="hidden" name="id" value={annonce.id} />
        <label htmlFor="title">Titre :</label>
        <input
          id="title"
          name="title"
          type="text"
          defaultValue={annonce.title}
          required
          className="border p-2"
        />
        <label htmlFor="description">Description :</label>
        <textarea
          id="description"
          name="description"
          rows={6}
          defaultValue={annonce.description}
          required
          className="border p-2"
        />

        <label className="flex flex-col gap-1">
          Prix
          <input
            type="number"
            name="price"
            min={1}
            defaultValue={annonce?.price}
            required
            className="rounded border p-2"
          />
        </label>

        <label className="flex flex-col gap-1">
          Date de publication
          <input
            type="datetime-local"
            name="date"
            defaultValue={annonce?.date.replace(" ", "T").slice(0, 16)}
            required
            className="rounded border p-2"
          />
        </label>

        <div className="flex gap-4">
          <button type="submit" className="border px-4 py-2">
            Enregistrer
          </button>
          <Link
            href={`/listings/${annonce.id}`}
            className="underline self-center"
          >
            Annuler
          </Link>
        </div>
      </form>
    </section>
  );
}
