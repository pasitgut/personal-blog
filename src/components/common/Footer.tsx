import { Github, Linkedin } from "lucide-react";
import Container from "./Container";

export default function Footer() {
  return (
    <footer className="py-4 mt-12 border-t border-gray-100 dark:border-y-gray-900">
      <Container>
        <div className="flex flex-col md:flexflex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            @ {new Date().getFullYear()} MyDevBlog.
          </p>
          <div className="flex gap-4 text-gray-400">
            <a
              href="https://github.com/pasitgut"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-gray-900 transition"
            >
              <Github size={20} />
            </a>
            <a href="#" className="hover:text-blue-700 transition">
              <Linkedin size={20} />
            </a>
            <a href="#"></a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
