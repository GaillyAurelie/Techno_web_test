import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/listings" className="hover:text-gray-400">
            Annonces
          </Link>
        </li>
      </ul>
    </nav>
  );
}
