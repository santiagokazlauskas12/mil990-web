import { Link } from "react-router-dom";
import { ChevronRight } from "lucide-react";

export default function PostCard({ post }) {
  const href = `/blog/${post.slug}`;
  return (
    <article className="grid grid-cols-[minmax(0,42%)_1fr] gap-5">
      <div>
        <Link to={href} className="block overflow-hidden">
          <img src={post.image} alt={post.title} loading="lazy" className="aspect-[7/5] w-full object-cover transition-transform duration-500 hover:scale-105" />
        </Link>
        <p className="mt-2 text-[13px] text-neutral-400">tiempo estimado de lectura : {post.readingTime}</p>
      </div>
      <div>
        <h3 className="text-[20px] font-bold leading-[1.25] text-white md:text-[22px]">
          <Link to={href} className="hover:text-brand">{post.title}</Link>
        </h3>
        <p className="mt-3 line-clamp-5 text-[15px] leading-[1.5] text-neutral-400">{post.excerpt}</p>
        <Link to={href} className="mt-3 inline-flex items-center gap-1 text-[15px] text-neutral-200 hover:text-brand">
          Más información <ChevronRight size={15} />
        </Link>
      </div>
    </article>
  );
}
