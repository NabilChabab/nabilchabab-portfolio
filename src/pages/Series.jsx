import { ScrollAnimation } from "@/components/ScrollAnimation";
import { posts } from "@/config/series";
import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";

const Series = () => (
  <div className="mx-auto max-w-7xl px-4 pb-16 pt-28 sm:px-6 lg:px-8">
    <ScrollAnimation
      as="h1"
      className="font-display text-6xl text-fg sm:text-8xl"
    >
      Chef Series
    </ScrollAnimation>
    <ScrollAnimation
      as="p"
      delay={100}
      className="mt-4 max-w-2xl text-lg leading-relaxed text-muted-soft"
    >
      Short lessons about building apps, told from the kitchen. Open one to read
      it.
    </ScrollAnimation>

    <ul className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
      {posts.map((post, index) => (
        <ScrollAnimation as="li" delay={index * 120} key={post.slug}>
          <Link to={`/chef-series/${post.slug}`} className="project-card group">
            <img
              src={post.small}
              alt=""
              width={640}
              height={800}
              decoding="async"
              className="aspect-[4/5] w-full object-cover"
            />
            <div className="p-5 sm:p-6">
              <p className="text-sm text-accent">
                Chef&apos;s Code #{post.number}, {post.topic}
              </p>
              <h2 className="font-display mt-1 text-4xl text-fg">
                {post.title}
              </h2>
              <p className="mt-2 text-muted-soft">{post.teaser}</p>
              <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-fg group-hover:text-accent">
                Read the post
                <ArrowRight
                  className="h-4 w-4 transition-transform group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        </ScrollAnimation>
      ))}
    </ul>
  </div>
);

export default Series;
