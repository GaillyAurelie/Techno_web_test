import Link from "next/link";

export function Navbar() {
  return (
    <nav className="bg-gray-800 text-white p-4">
      <ul className="flex space-x-4">
        <li>
          <Link href="/my-blog" className="hover:text-gray-400">
            My blog
          </Link>
        </li>
      </ul>
    </nav>
  );
}
