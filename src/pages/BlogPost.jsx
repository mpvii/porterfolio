import { Link, useParams } from "react-router-dom";
import { FiArrowLeft } from "react-icons/fi";
import { formatDate, getPost, renderMarkdown } from "../lib/posts";
import NotFound from "./NotFound";

const BlogPost = () => {
  const { slug } = useParams();
  const post = getPost(slug);

  if (!post) return <NotFound />;

  return (
    <main className="min-h-screen bg-slate-950 px-4 pb-20 pt-28 text-left text-slate-100 md:px-8">
      <article className="mx-auto max-w-3xl">
        <Link
          to="/blog"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
        >
          <FiArrowLeft /> All posts
        </Link>
        <header className="mt-6 border-b border-white/10 pb-6">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <time
              dateTime={post.date}
              className="text-sm font-medium text-indigo-300"
            >
              {formatDate(post.date)}
            </time>
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-white/5 px-2 py-0.5 text-xs text-slate-400"
              >
                {tag}
              </span>
            ))}
          </div>
          <h1 className="mt-3 text-4xl font-black leading-tight text-white md:text-5xl">
            {post.title}
          </h1>
          {post.summary && (
            <p className="mt-4 text-lg text-slate-400">{post.summary}</p>
          )}
        </header>
        <div
          className="post-body mt-2"
          dangerouslySetInnerHTML={{ __html: renderMarkdown(post.body) }}
        />
      </article>
    </main>
  );
};

export default BlogPost;
