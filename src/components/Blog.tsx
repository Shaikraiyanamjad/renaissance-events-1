import { ArrowRight } from "lucide-react";

const blogPosts = [
  {
    title: "Trends in Mega Conventions 2026",
    excerpt:
      "Discover the emerging technologies and design philosophies shaping the future of large-scale gatherings.",
    category: "Industry Insights",
    date: "January 15, 2026",
    readTime: "5 min read",
  },
  {
    title: "The Art of Luxury Gala Planning",
    excerpt:
      "Behind the scenes of creating unforgettable black-tie events that leave lasting impressions.",
    category: "Event Planning",
    date: "January 8, 2026",
    readTime: "4 min read",
  },
  {
    title: "Sustainability in Corporate Events",
    excerpt:
      "How leading organizations are incorporating eco-conscious practices without compromising elegance.",
    category: "Sustainability",
    date: "December 28, 2025",
    readTime: "6 min read",
  },
];

const Blog = () => {
  return (
    <section id="blog" className="section-padding bg-background">
      <div className="container-narrow">
        {/* Section Header */}
        <div className="text-center mb-16">
          <div className="divider-elegant mb-6" />
          <h2 className="heading-section text-foreground mb-4">
            Industry Insights
          </h2>
          <p className="subheading max-w-2xl mx-auto">
            Expert perspectives on the evolving landscape of world-class events.
          </p>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {blogPosts.map((post, index) => (
            <article
              key={post.title}
              className="group cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Placeholder Image */}
              <div className="aspect-[16/10] bg-secondary mb-6 overflow-hidden rounded-lg">
                <div className="w-full h-full bg-gradient-to-br from-primary/10 to-primary/5 flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
                  <span className="font-heading text-4xl text-primary/20">R</span>
                </div>
              </div>

              {/* Category & Date */}
              <div className="flex items-center gap-4 mb-3">
                <span className="font-body text-xs font-medium text-primary uppercase tracking-wider">
                  {post.category}
                </span>
                <span className="text-muted-foreground text-xs">
                  {post.readTime}
                </span>
              </div>

              {/* Title */}
              <h3 className="font-heading text-xl font-semibold text-foreground mb-3 group-hover:text-primary transition-colors">
                {post.title}
              </h3>

              {/* Excerpt */}
              <p className="font-body text-muted-foreground text-sm leading-relaxed mb-4">
                {post.excerpt}
              </p>

              {/* Read More Link */}
              <a
                href="#"
                className="inline-flex items-center gap-2 font-body text-sm font-medium text-primary group-hover:gap-3 transition-all"
              >
                Read Article
                <ArrowRight className="w-4 h-4" />
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;
