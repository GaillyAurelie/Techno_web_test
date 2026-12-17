import Link from "next/link";
import { notFound } from "next/navigation";
import { getAnnonce } from "@/lib/listing";
import { connection } from "next/server";

export const instant = false;

type ListingsAnnoncePageProps = {
  params: Promise<{ id: string }>;
};

export default async function ListingsAnnoncePage(
  props: ListingsAnnoncePageProps,
) {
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
    <article className="space-y-4">
      <h1 className="text-2xl text-purple-600">{annonce.title}</h1>
      <p className="whitespace-pre-wrap">{annonce.description}</p>

      <div className="flex gap-4">
        <Link href={`/listings/edit/${annonce.id}`} className="underline">
          Modifier
        </Link>
        <Link href="/listings" className="underline">
          Retour aux annonces
        </Link>
      </div>
    </article>
  );
}
