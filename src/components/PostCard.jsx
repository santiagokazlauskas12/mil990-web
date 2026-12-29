import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

// Blog card as on the original home: image (300px, natural height) + reading time,
// then title, full excerpt and "Más información". Stacked on mobile.
export default function PostCard({ post }) {
  const href = `/blog/${post.slug}/`;
  return (
    <article className="flex flex-col gap-[10px] md:flex-row md:gap-[30px]">
      <div className="md:w-[300px] md:shrink-0">
        <Link to={href} className="block overflow-hidden">
          <img src={post.image} alt={post.title} loading="lazy" className="h-auto w-full transition-transform duration-500 hover:scale-105" />
        </Link>
        <p className="t-body mt-[10px] text-white">tiempo estimado de lectura : {post.readingTime}</p>
      </div>
      <div className="md:w-[300px]">
        <h3 className="t-item">
          <Link to={href} className="text-paper transition-colors hover:text-brand">{post.title}</Link>
        </h3>
        <p className="t-body mt-[12px] text-white">{post.excerpt}</p>
        <Link to={href} className="t-body mt-[3px] inline-flex items-center gap-1 text-paper transition-colors hover:text-brand">
          Más información <ChevronRight size={18} />
        </Link>
      </div>
    </article>
  );
}
