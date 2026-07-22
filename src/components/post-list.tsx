import Link from "next/link";
import { Post } from "@/types/post";

interface PostListProps {
  posts: Post[];
}

export default function PostList({ posts }: PostListProps) {
  return (
    <div className="post-list">
      {posts.map((post) => (
        <div key={post.id} className="post-item">
          <h2>
            <Link href={`/post/${post.id}`}>{post.title}</Link>
          </h2>
        </div>
      ))}
    </div>
  );
}