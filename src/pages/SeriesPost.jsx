import { CONTACT_INFO } from "@/config/contact";
import { findPost, posts } from "@/config/series";
import NotFound from "@/pages/NotFound";
import { ArrowLeft, ArrowRight, Linkedin } from "lucide-react";
import { Link, useParams } from "react-router-dom";

const SeriesPost = () => {
  const post = findPost(useParams().slug);
  if (!post) return <NotFound />;

  const [lead, ...paragraphs] = post.text.split("\n\n");
  const next = posts[(posts.indexOf(post) + 1) % posts.length];

  return (
    <article className="mx-auto max-w-6xl px-4 pb-16 pt-28 sm:px-6">
      <Link
        to="/chef-series"
        className="inline-flex items-center gap-2 text-sm text-muted hover:text-fg"
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        All posts
      </Link>

      <div className="mt-8 grid items-start gap-10 lg:grid-cols-2 lg:gap-16">
        <img
          key={post.slug}
          src={post.image}
          alt={post.alt}
          width={1080}
          height={1350}
          className="w-full rounded-2xl border border-hairline lg:sticky lg:top-24"
        />
        <div>
          <p className="text-accent">
            Chef&apos;s Code #{post.number}, {post.topic}
          </p>
          <h1 className="font-display mt-1 text-6xl text-fg sm:text-7xl">
            {post.title}
          </h1>
          <p className="mt-6 text-2xl font-semibold leading-snug text-fg">
            {lead}
          </p>
          <div className="mt-6 space-y-5 whitespace-pre-line text-lg leading-relaxed text-muted-soft">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <a
            href={CONTACT_INFO.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-ghost mt-8"
          >
            <Linkedin className="h-4 w-4" aria-hidden="true" />
            Follow me on LinkedIn
          </a>
        </div>
      </div>

      <Link
        to={`/chef-series/${next.slug}`}
        className="group mt-20 flex items-end justify-between gap-6 border-t border-hairline pt-8"
      >
        <span>
          <span className="block text-sm text-muted">
            {next.number === 1 ? "Back to the first post" : "Next post"}
          </span>
          <span className="font-display block text-4xl text-fg group-hover:text-accent sm:text-5xl">
            {next.title}
          </span>
        </span>
        <ArrowRight
          className="mb-2 h-7 w-7 text-accent transition-transform group-hover:translate-x-1"
          aria-hidden="true"
        />
      </Link>
    </article>
  );
};

export default SeriesPost;
