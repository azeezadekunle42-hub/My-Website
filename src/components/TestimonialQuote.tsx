const TestimonialQuote = () => {
  return (
    <section className="py-16 px-4 md:px-8">
      <div className="max-w-3xl mx-auto text-center">
        <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8">
          "Working with Joseph felt like having a seasoned design
          partner who truly understood our vision for Zazzle
          and brought it to life in ways we hadn't even imagined."
        </p>
        <div className="flex items-center justify-center gap-3">
          <img 
            src="https://framerusercontent.com/images/pKKKvDTDIMbGXt4SKNGc5PEgrkU.jpg" 
            alt="Client" 
            className="w-10 h-10 rounded-full object-cover"
          />
          <div className="text-left">
            <p className="text-sm font-medium text-foreground">Deborah Keens</p>
            <p className="text-xs text-muted-foreground">Founder of Zazzle</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialQuote;
