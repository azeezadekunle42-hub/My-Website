const testimonials = [
  {
    rating: 5,
    text: "The level of quality and attention to detail Joseph brings to every project is unmatched. He truly understands how to create designs that convert.",
    author: "Sarah Mitchell",
    role: "CEO, TechFlow"
  },
  {
    rating: 5,
    text: "Working with Joseph felt like having a seasoned design partner who truly understood our vision for Zazzle and brought it to life in ways we hadn't even imagined.",
    author: "Michael Chen",
    role: "Founder, Zazzle"
  },
  {
    rating: 5,
    text: "I've worked with many designers, but Joseph's ability to translate complex ideas into beautiful, functional designs is truly exceptional.",
    author: "Emily Roberts",
    role: "Product Lead, Stripe"
  },
  {
    rating: 5,
    text: "Joseph delivered beyond our expectations. His strategic approach to design helped us increase our conversion rate by 40%.",
    author: "David Park",
    role: "CMO, Dropbox"
  },
  {
    rating: 5,
    text: "The attention to detail and user-centric approach Joseph brings is remarkable. Our users love the new interface.",
    author: "Lisa Wang",
    role: "VP Design, Airbnb"
  },
  {
    rating: 5,
    text: "Joseph's designs don't just look good - they perform. Our engagement metrics improved significantly after the redesign.",
    author: "James Wilson",
    role: "Head of Product, Slack"
  }
];

const TestimonialsSection = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-12">
          Hear from what my<br />
          <span className="text-muted-foreground">clients have to say.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index}
              className="bg-card border border-border rounded-2xl p-6 hover:shadow-lg transition-shadow"
            >
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-foreground text-sm">★</span>
                ))}
              </div>
              
              <p className="text-foreground text-sm leading-relaxed mb-6">
                "{testimonial.text}"
              </p>
              
              <div>
                <p className="text-sm font-medium text-foreground">{testimonial.author}</p>
                <p className="text-xs text-muted-foreground">{testimonial.role}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;
