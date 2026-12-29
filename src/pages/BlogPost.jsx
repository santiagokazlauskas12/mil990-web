import { Link, useParams } from "react-router-dom";
import useSeo from "../hooks/useSeo";
import { findPost, formatDate, posts } from "../data/content";
import PageHeader from "../components/PageHeader";
import NotFound from "./NotFound";

export default function BlogPost() {
  const { slug } = useParams();
  const post = findPost(slug);
  useSeo({
    title: post ? `${post.title} - MIL990` : "Página no encontrada - MIL990",
    description: post?.description,
    path: post ? `/blog/${post.slug}` : "/",
    image: post ? `https://www.mil990.com${post.image}` : undefined,
  });
  if (!post) return <NotFound />;
  const related = posts.filter((p) => p.slug !== post.slug).slice(0, 3);
  return (
    <article className="pb-20">
      <PageHeader title={post.title} crumbs={[{ label: "Blog", to: "/blog" }, { label: post.title }]} />
      <div className="mx-auto mt-6 max-w-3xl px-6">
        <p className="text-center text-[14px] text-neutral-400">
          tiempo estimado de lectura : {post.readingTime} · <time dateTime={post.date}>{formatDate(post.date)}</time>
        </p>
        <img src={post.image} alt={post.title} className="mt-8 w-full rounded-sm" />
        <div className="prose-mil mt-8" dangerouslySetInnerHTML={{ __html: post.html }} />
        {post.tags.length > 0 && (
          <ul className="mt-8 flex flex-wrap gap-2">
            {post.tags.map((t) => <li key={t} className="rounded-full border border-neutral-600 px-3 py-1 text-[13px] text-neutral-300">{t}</li>)}
          </ul>
        )}
        <h2 className="mt-14 text-[24px] font-bold text-white">Artículos relacionados</h2>
        <ul className="mt-6 grid gap-6 sm:grid-cols-3">
          {related.map((p) => (
            <li key={p.slug}>
              <Link to={`/blog/${p.slug}`} className="group block">
                <img src={p.image} alt={p.title} loading="lazy" className="aspect-[7/5] w-full object-cover" />
                <p className="mt-2 text-[16px] font-bold leading-[1.3] text-white group-hover:text-brand">{p.title}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
