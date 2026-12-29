import { HOME_POSTS } from "../../data/site";
import { findPost } from "../../data/content";
import Reveal from "../Reveal";
import { CenteredTitle } from "../SectionTitle";
import PostCard from "../PostCard";

export default function BlogGrid() {
  const list = HOME_POSTS.map(findPost).filter(Boolean);
  return (
    <section id="blog" className="scroll-mt-[61px] bg-night pb-[20px] pt-[50px] md:scroll-mt-[70px] md:pb-[139px] md:pt-[100px]">
      <div className="wrap">
        <CenteredTitle>Blog</CenteredTitle>
        <Reveal className="mt-[33px] grid gap-[40px] md:mt-[39px] md:grid-cols-2 md:gap-x-[30px] md:gap-y-[48px]">
          {list.map((post) => <PostCard key={post.slug} post={post} />)}
        </Reveal>
      </div>
    </section>
  );
}
