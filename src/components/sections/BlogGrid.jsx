import { HOME_POSTS } from "../../data/site";
import { findPost } from "../../data/content";
import { CenteredTitle } from "../SectionTitle";
import PostCard from "../PostCard";

export default function BlogGrid() {
  const list = HOME_POSTS.map(findPost).filter(Boolean);
  return (
    <section id="blog" className="scroll-mt-[70px] bg-night py-16 md:py-24">
      <div className="mx-auto max-w-6xl px-6">
        <CenteredTitle>Blog</CenteredTitle>
        <div className="mt-12 grid gap-x-12 gap-y-12 md:grid-cols-2">
          {list.map((post) => <PostCard key={post.slug} post={post} />)}
        </div>
      </div>
    </section>
  );
}
