import { getAllPost } from "@/lib/api";
import PostList from "@/components/post-list";

export default async function PostPage() {
  const posts = await getAllPost();

  return (
    <>
      <h1 className="main-heading">Daftar Tulisan</h1>
      <PostList posts={posts} />
    </>
  );
}