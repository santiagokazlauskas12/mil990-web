import useSeo from "../hooks/useSeo";
import { posts } from "../data/content";
import PageHeader from "../components/PageHeader";
import PostCard from "../components/PostCard";

export default function BlogIndex() {
  useSeo({ title: "Blog - MIL990", description: "Ideas, estrategia y marketing digital desde la mirada de MIL990.", path: "/blog" });
  return (
    <section className="pb-20">
      <PageHeader title="Blog" crumbs={[{ label: "Blog" }]} />
      <div className="mx-auto mt-12 grid max-w-6xl gap-12 px-6 md:grid-cols-2">
        {posts.map((post) => <PostCard key={post.slug} post={post} />)}
      </div>
    </section>
  );
}
