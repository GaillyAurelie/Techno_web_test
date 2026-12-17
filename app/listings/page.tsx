import { Suspense } from "react";
import Link from "next/link";
import { deleteAnnonce, getAnnonces } from "@/lib/listing";
import { connection } from "next/server";

export const instant = false;

async function AnnoncesList() {
  await connection();
  let annonces: Awaited<ReturnType<typeof getAnnonces>>;

  try {
    annonces = await getAnnonces();
  } catch (error) {
    console.error("Failed to fetch tasks:", error);

    return (
      <p className="mt-6 rounded-xl border border-red-400/40 bg-red-400/10 px-6 py-4 text-center text-sm font-medium text-red-300">
        Unable to connect to the database.
      </p>
    );
  }

  if (annonces.length === 0) {
    return <p>Aucune annonce pour le moment.</p>;
  }

  return (
    <ul className="list-disc list-inside space-y-2">
      {annonces.map((annonce) => (
        <li key={annonce.id}>
          <Link
            href={`/listings/${annonce.id}`}
            className="underline font-medium"
          >
            {annonce.title}
          </Link>
          <Link
            href={`/listings/edit/${annonce.id}`}
            className="ml-3 underline"
          >
            Modifier
          </Link>
          <form
            action={deleteAnnonce.bind(null, annonce.id)}
            className="inline ml-3"
          >
            <button type="submit">Supprimer</button>
          </form>
        </li>
      ))}
    </ul>
  );
}

export default function ListingPage() {
  return (
    <section className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl text-purple-600">Listing</h1>
        <Link
          href="/listings/new"
          className="bg-purple-600 text-white px-4 py-2 rounded hover:bg-purple-700"
        >
          Nouvelle annonce
        </Link>
      </div>

      <Suspense fallback={<p>Chargement des annonces...</p>}>
        <AnnoncesList />
      </Suspense>
    </section>
  );
}
