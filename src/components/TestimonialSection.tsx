const TestimonialSection = () => {
  return (
    <section className="relative bg-background py-24 px-6 border-t border-b border-border">
      <div className="mx-auto" style={{ maxWidth: '80%' }}>
        <div className="max-w-4xl mx-auto text-center">
          {/* Testimonial Quote */}
          <blockquote className="mb-12">
            <p className="text-3xl md:text-4xl lg:text-5xl font-medium leading-tight mb-8 text-foreground" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.01em',
              lineHeight: '1.3'
            }}>
              "Working with Rasheed felt like having a seasoned design partner who{' '}
              <span className="font-semibold">truly understood our vision for Zazzle</span>
              {' '}and brought it to life in ways we hadn't even imagined."
            </p>
          </blockquote>

          {/* Author Info */}
          <div className="flex items-center justify-center gap-4">
            <img 
              src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" 
              alt="Thomas Weber" 
              className="w-14 h-14 rounded-full object-cover border-2 border-border"
            />
            <div className="text-left">
              <p className="text-lg font-semibold text-foreground">Thomas Weber</p>
              <p className="text-sm text-muted-foreground">Co-founder of Zazzle</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
