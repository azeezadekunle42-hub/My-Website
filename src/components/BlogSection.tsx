import { ArrowUpRight } from 'lucide-react';

const blogPosts = [
  {
    title: "Design portfolio mistakes that cost you high-paying clients",
    image: "https://images.unsplash.com/photo-1558655146-9f40138edfeb?w=400&h=300&fit=crop",
    date: "Dec 15, 2024"
  },
  {
    title: "Pricing your design services to attract the right clients",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=400&h=300&fit=crop",
    date: "Dec 10, 2024"
  },
  {
    title: "Why every design project needs a creative brief",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=300&fit=crop",
    date: "Dec 5, 2024"
  }
];

const BlogSection = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex items-center justify-between mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground">
            From my blog,<br />
            <span className="text-muted-foreground">design insights.</span>
          </h2>
          
          <a 
            href="#" 
            className="flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground transition-colors"
          >
            View All
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>
        
        <div className="grid md:grid-cols-3 gap-6">
          {blogPosts.map((post, index) => (
            <a 
              key={index}
              href="#"
              className="group"
            >
              <div className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-shadow">
                <div className="aspect-[4/3] overflow-hidden">
                  <img 
                    src={post.image} 
                    alt={post.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-5">
                  <p className="text-xs text-muted-foreground mb-2">{post.date}</p>
                  <h3 className="text-sm font-medium text-foreground leading-snug group-hover:text-primary transition-colors">
                    {post.title}
                  </h3>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default BlogSection;
