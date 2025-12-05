import Container from "@/components/common/Container";
import PostCard from "@/components/ui/PostCard";
import { getPosts } from "@/lib/blog";

export default function Home() {
  const posts = getPosts();
  return (
    <Container>
      <section className="space-y-8">
        <div className="border-b border-gray-100 dark:border-gray-700 pb-8">
          <h1 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-white">
            Latest Writings
          </h1>
          <p className="mt-2 text-gray-500 dark:text-gray-400">
            ความคิด เรื่องราว และการเขียนโค้ด
          </p>
        </div>
        <div className="grid gap-4">
          {posts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      </section>
    </Container>
  );
}
