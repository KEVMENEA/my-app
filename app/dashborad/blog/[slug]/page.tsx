import PostCard from "@/app/components/PostCard";

async function fetchDetailPost(id: string) {
  const BASE_API =
    process.env.NEXT_PUBLIC_API_URL ?? "https://jsonplaceholder.typicode.com";
  const res = await fetch(`${BASE_API}/posts/${id}`);
  if (!res.ok) throw new Error(`Failed to fetch post ${id}: ${res.status}`);
  const post = await res.json();
  return post;
}

export default async function BlogPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await fetchDetailPost(slug);

  return (
    <main className="mx-auto max-w-3xl px-6 py-10">
      <PostCard
        userId={post.userId}
        id={post.id}
        title={post.title}
        body={post.body}
      />
    </main>
  );
}
