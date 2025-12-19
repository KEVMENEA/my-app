import PostCard from "../components/PostCard";
import { PostRespone } from "../libs/posts";

async function fetchPosts() {
  const BASE_API =
    process.env.NEXT_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com";
  const res = await fetch(`${BASE_API}/posts`);
  if (!res.ok) throw new Error(`Failed to fetch posts: ${res.status}`);
  const posts: PostRespone[] = await res.json();

  return posts;
}
export default async function DashboardPage() {
  const posts = await fetchPosts();

  return (
    <main className=" mx-auto max-w-7xl px-6 py-8">
      <h1 className="mb-8 text-3xl font-bold">Dashboard</h1>
      <section className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {posts.map((post) => (
          <a
            href={`/dashborad/blog/${post.id}`}
            key={post.id}
            className="block focus:outline-none focus:ring-2 focus:ring-yellow-400 rounded-xl"
          >
            <PostCard
              userId={post.userId}
              id={post.id}
              title={post.title}
              body={post.body}
            />
          </a>
        ))}
      </section>
    </main>
  );
}
