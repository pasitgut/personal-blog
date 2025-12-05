import Link from "next/link";
import { Post } from "@/types";
import Tag from "./Tag";
import { Calendar } from "lucide-react";

export default function PostCard({ post }: { post: Post }) {
  return (
    //bg-[#2a2a2f], bg-[#1c1c1f]
    <article className="group relative flex flex-col items-start p-4 -mx-4 rounded-xl bg-white dark:bg-[#1c1c1f] hover:bg-gray-50 dark:hover:bg-[#2a2a2f] transition-colors">
      <div className="flex items-center gap-x-4 text-xs text-gray-500 dark:text-gray-400 mb-2">
        <time dateTime={post.meta.date} className="flex items-center gap-1">
          <Calendar size={14} />
          {post.meta.date}
        </time>
        <div className="flex gap-2">
          {post.meta.tags.map((tag) => (
            <Tag key={tag} text={tag} />
          ))}
        </div>
      </div>

      <h3 className="text-xl font-semibold leading-6 text-gray-900 dark:text-white group-hover:text-blue-600 transition">
        <Link href={`/blog/${post.slug}`}>
          <span className="absolute inset-0" />
          {post.meta.title}
        </Link>
      </h3>

      <p className="mt-2 line-clamp-2 text-sm leading-6 text-gray-600 dark:text-gray-300">
        {post.meta.description}
      </p>
    </article>
  );
}
