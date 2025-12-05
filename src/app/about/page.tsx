import Image from "next/image";
import Container from "@/components/common/Container";
import { Mail, Github, Linkedin, MapPin, Terminal } from "lucide-react";

export const metadata = {
  title: "About Me - MyDevBlog",
  description: "Developer, Learner, and Tech Enthusiast",
};

export default function About() {
  return (
    <Container>
      <div className="space-y-12">
        {/* Header Section */}
        <section className="flex flex-col-reverse md:flex-row gap-8 items-start md:items-center justify-between border-b border-gray-100 dark:border-gray-800 pb-12">
          <div className="space-y-4 max-w-lg">
            <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 dark:text-white sm:text-5xl">
              Hi, I&apos;m{" "}
              <span className="text-blue-600 dark:text-blue-400">Pasit</span>.
            </h1>
            <p className="text-lg text-gray-600 dark:text-gray-300 leading-relaxed">
              {/*Software Engineer & Tech Enthusiast. ชอบเปลี่ยนกาแฟให้เป็นโค้ด
              และหลงใหลในการสร้าง Minimal User Interface*/}
              คำอธิบายตัวเองสั้นๆ 2-3 บรรทัด
            </p>
            <div className="flex items-center gap-2 text-gray-500 dark:text-gray-400 text-sm">
              <MapPin size={16} />
              <span>Khon Kaen, Thailand</span>
            </div>
          </div>

          {/* Profile Image - อย่าลืมเอารูป profile.jpg ไปใส่ใน public/ */}
          <div className="relative w-32 h-32 md:w-40 md:h-40 shrink-0">
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500 to-purple-500 rounded-full opacity-10 blur-2xl"></div>
            {/* ใช้ div placeholder แทนรูปจริงก่อน ถ้ามีรูปให้ใช้ <Image /> */}
            <div className="w-full h-full rounded-full bg-gray-200 dark:bg-gray-800 flex items-center justify-center border-4 border-white dark:border-gray-950 shadow-lg">
              <Terminal size={40} className="text-gray-400" />
            </div>
          </div>
        </section>

        {/* Tech Stack Section */}
        <section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Tech Stack
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {[
              "TypeScript",
              "Next.js",
              "React",
              "TailwindCSS",
              "Node.js",
              "Python",
              "PostgreSQL",
              "Git",
            ].map((tech) => (
              <div
                key={tech}
                className="flex items-center justify-center p-4 rounded-lg bg-gray-50 dark:bg-gray-900 border border-gray-100 dark:border-gray-800 text-gray-700 dark:text-gray-300 font-medium hover:border-blue-500 dark:hover:border-blue-500 transition-colors cursor-default"
              >
                {tech}
              </div>
            ))}
          </div>
        </section>

        {/* Experience / Timeline Section (Optional) */}
        {/*<section className="space-y-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Experience
          </h2>
          <div className="space-y-8 border-l-2 border-gray-100 dark:border-gray-800 ml-3 pl-8 relative">
            <div className="relative">
              <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-gray-950 bg-blue-500"></span>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Senior Frontend Dev
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                Company A • 2023 - Present
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Building scalable web applications with Next.js.
              </p>
            </div>

            <div className="relative">
              <span className="absolute -left-[39px] top-1 h-5 w-5 rounded-full border-4 border-white dark:border-gray-950 bg-gray-300 dark:bg-gray-700"></span>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white">
                Junior Developer
              </h3>
              <p className="text-gray-500 dark:text-gray-400 text-sm mb-2">
                Company B • 2021 - 2023
              </p>
              <p className="text-gray-600 dark:text-gray-300">
                Learned the fundamentals of web development.
              </p>
            </div>
          </div>
        </section>*/}

        {/* Contact Section */}
        <section className="space-y-6 pb-10">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
            Connect
          </h2>
          <p className="text-gray-600 dark:text-gray-300">
            สนใจร่วมงาน หรืออยากพูดคุยเรื่อง Tech?
            ติดต่อได้ทางช่องทางด้านล่างนี้ครับ
          </p>
          <div className="flex gap-4">
            <a
              href="mailto:pasitgut.dev@gmail.com"
              className="flex items-center gap-2 px-4 py-2 rounded-md bg-gray-900 dark:bg-white text-white dark:text-gray-900 font-medium hover:opacity-90 transition"
            >
              <Mail size={18} /> Email Me
            </a>
            <a
              href="https://github.com/pasitgut"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center w-10 h-10 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition text-gray-700 dark:text-gray-300"
            >
              <Github size={20} />
            </a>
            <a
              href="#"
              className="flex items-center justify-center w-10 h-10 rounded-md bg-gray-100 dark:bg-gray-800 hover:bg-blue-50 dark:hover:bg-blue-900/30 transition text-gray-700 dark:text-blue-400"
            >
              <Linkedin size={20} />
            </a>
          </div>
        </section>
      </div>
    </Container>
  );
}
