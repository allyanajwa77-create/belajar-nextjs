import { getLastPost } from "@/lib/api";
import PostList from "@/components/post-list";

export default async function Home() {
  const posts = await getLastPost();

  return (
    <>
      <h1 className="main-heading">Selamat Datang di NextJS News</h1>
      <p className="subtitle">
        Lorem ipsum dolor sit amet consectetur adipisicing elit. Quae expedita
        sapiente reiciendis voluptatibus illum corporis.
      </p>
      <PostList posts={posts} />
    </>
  );
}