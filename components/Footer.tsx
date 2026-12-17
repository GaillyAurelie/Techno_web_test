import Link from "next/link";

export function Footer() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/" className="hover:text-gray-400">
            All rights reserved
          </Link>
        </li>
      </ul>
    </nav>
  );
}
