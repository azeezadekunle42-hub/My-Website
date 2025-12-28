const TestimonialSection = () => {
  return (
    <section className="relative bg-background py-12 sm:py-16 md:py-20 lg:py-24 px-4 sm:px-6 border-t border-b border-border">
      <div className="mx-auto max-w-full sm:max-w-[90%] md:max-w-[85%] lg:max-w-[80%]">
        <div className="max-w-full sm:max-w-2xl md:max-w-4xl mx-auto text-center">
          {/* Testimonial Quote */}
          <blockquote className="mb-8 sm:mb-10 md:mb-12">
            <p className="text-lg sm:text-xl md:text-2xl lg:text-[28px] font-medium mb-6 sm:mb-8 text-foreground line-clamp-3 px-2 sm:px-0" style={{
              fontFamily: 'system-ui, -apple-system, sans-serif',
              letterSpacing: '-0.01em',
              lineHeight: '1.4'
            }}>
              "Working with Rasheed felt like having a seasoned design partner who{' '}
              <span className="font-semibold">truly understood our vision for Zazzle</span>
              {' '}and brought it to life in ways we hadn't even imagined."
            </p>
          </blockquote>

          {/* Author Info */}
          <div className="flex items-center justify-center gap-3 sm:gap-4">
            <img 
              src="https://i.ibb.co/QvPkD3Td/Untitled-design-21.png" 
              alt="Thomas Weber" 
              className="w-12 h-12 sm:w-14 sm:h-14 rounded-full object-cover border-2 border-border"
            />
            <div className="text-left">
              <p className="text-base sm:text-lg font-semibold text-foreground">Thomas Weber</p>
              <p className="text-xs sm:text-sm text-muted-foreground">Co-founder of Zazzle</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialSection;
