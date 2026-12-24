import { Link } from "react-router-dom";
import { FiArrowLeft, FiArrowRight } from "react-icons/fi";
import { formatDate, getAllPosts } from "../lib/posts";

const Blog = () => {
  const posts = getAllPosts();

  return (
    <main className="min-h-screen bg-slate-950 px-4 pb-20 pt-28 text-left text-slate-100 md:px-8">
      <div className="mx-auto max-w-3xl">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-sm text-slate-400 hover:text-white"
        >
          <FiArrowLeft /> Back home
        </Link>
        <h1 className="mt-6 text-4xl font-black md:text-5xl">
          Blog<span className="text-indigo-500">.</span>
        </h1>
        <p className="mt-3 text-slate-400">
          Notes on engineering, tools and whatever I'm building.
        </p>

        {posts.length === 0 ? (
          <p className="mt-12 text-slate-400">
            Nothing published yet — check back soon.
          </p>
        ) : (
          <div className="mt-10 space-y-5">
            {posts.map((post) => (
              <Link
                key={post.slug}
                to={`/blog/${post.slug}`}
                className="group block rounded-2xl border border-white/10 bg-slate-900/70 p-6 transition-all hover:-translate-y-0.5 hover:border-indigo-400/40"
              >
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
                <h2 className="mt-2 text-2xl font-bold text-white group-hover:text-indigo-200">
                  {post.title}
                </h2>
                {post.summary && (
                  <p className="mt-2 text-slate-300">{post.summary}</p>
                )}
                <span className="mt-3 inline-flex items-center gap-1.5 text-sm font-semibold text-indigo-300">
                  Read post <FiArrowRight />
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </main>
  );
};

export default Blog;
