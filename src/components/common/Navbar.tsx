import Link from "next/link";
import Container from "./Container";
import { Terminal } from "lucide-react";
import ThemeToggle from "../ui/ThemeToggle";

export default function Navbar() {
  return (
    <nav className="border-b border-gray-100 dark:border-gray-700 py-6 sticky top-0 backdrop-blur-sm z-50">
      <Container>
        <div className="flex justify-between items-center">
          <Link
            href="/"
            className="flex items-center gap-2 font-bold text-xl text-gray-900 dark:text-white hover:text-gray-600 dark:hover:text-gray-300 transition"
          >
            <Terminal size={24} />
            <span>MyDevBlog</span>
          </Link>
          <div className="flex items-center gap-6">
            <div className="hidden sm:flex gap-6 text-sm font-medium text-gray-500 dark:text-gray-400">
              <Link
                href="/"
                className="hover:text-black dark:hover:text-white transition"
              >
                Home
              </Link>
              <Link
                href="/about"
                className="hover:text-black dark:hover:text-white transition"
              >
                About
              </Link>
            </div>
            <ThemeToggle />
          </div>
        </div>
      </Container>
    </nav>
  );
}
