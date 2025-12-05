import Link from "next/link";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import { getPostBySlug, getPosts } from "@/lib/blog";
import Tag from "@/components/ui/Tag";
import Container from "@/components/common/Container";
import { ArrowLeft, Clock } from "lucide-react";
import rehypeHighlight from "rehype-highlight";

export async function generateStaticParams() {
  const posts = getPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({
  params,
}: {
  params: { slug: string };
}) {
  const resolvedParams = await params;
  const post = getPostBySlug(resolvedParams.slug);
  if (!post) return notFound();

  const mdxOptions = {
    mdxOptions: {
      rehypePlugins: [rehypeHighlight],
    },
  };
  return (
    <Container>
      <Link
        href="/"
        className="inline-flex items-center text-sm text-gray-500 hover:text-black dark:hover:text-white mb-8 transition group"
      >
        <ArrowLeft
          size={16}
          className="mr-1 group-hover:-translate-x-1 transition-transform"
        />
        Back to home
      </Link>

      <article>
        <header className="mb-10 text-center">
          <div className="flex justify-center gap-2 mb-4">
            {post.meta.tags.map((tag) => (
              <Tag key={tag} text={tag} />
            ))}
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight text-gray-900 sm:text-5xl mb-4">
            {post.meta.title}
          </h1>
          <div className="flex justify-center items-center text-gray-500 text-sm">
            <Clock size={16} className="mr-2" />
            <time>{post.meta.date}</time>
          </div>
        </header>

        <div className="prose prose-slate prose-lg dark:prose-invert max-w-none mx-auto">
          <MDXRemote source={post.content} options={mdxOptions} />
        </div>
      </article>
    </Container>
  );
}
