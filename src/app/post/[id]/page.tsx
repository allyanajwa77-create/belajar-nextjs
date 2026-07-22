import { getDetailPost } from "@/lib/api";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function DetailPost({ params }: PageProps) {
  const { id } = await params;
  const post = await getDetailPost(Number(id));

  return (
    <div className="post-detail">
      <h1 className="main-heading">{post.title}</h1>
      <div className="content">
        <p>{post.body}</p>
      </div>
    </div>
  );
}