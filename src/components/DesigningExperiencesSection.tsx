const DesigningExperiencesSection = () => {
  return (
    <section className="py-20 px-4 md:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-16">
          Designing experiences<br />
          <span className="text-muted-foreground">that solve real problems.</span>
        </h2>
        
        <div className="grid md:grid-cols-2 gap-8 items-start">
          {/* Left Column - Profile Card */}
          <div className="bg-card border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-start gap-4 mb-6">
              <img 
                src="https://framerusercontent.com/images/qtdLa7QbKqPky8NoUcgNPzcmgCU.png" 
                alt="Joseph Alexander" 
                className="w-24 h-24 rounded-xl object-cover"
              />
              <div className="pt-2">
                <h3 className="font-semibold text-foreground text-lg">Joseph Alexander</h3>
                <p className="text-muted-foreground text-sm">@SirJoseph</p>
              </div>
            </div>
            
            <p className="text-muted-foreground text-sm leading-relaxed mb-4">
              I'm a UI Designer with 10+ years of experience working globally, I specialize in crafting digital products that not only look stunning but also drive real business results.
            </p>
            
            <p className="text-muted-foreground text-sm leading-relaxed">
              My experience spans from startups to Fortune 500s. With Fortune 500 experience in enterprise UX, startup agility, and design systems that scale. I've shipped products used by millions and helped clients raise over $50M through pitch decks and MVPs.
            </p>
          </div>
          
          {/* Right Column - Text Content */}
          <div className="space-y-8">
            <div>
              <p className="text-foreground text-sm leading-relaxed">
                I love turning ideas into something real through design. Whether it's sketching concepts on a whiteboard or prototyping in Figma, there's nothing more satisfying than watching an idea evolve into something users love.
              </p>
            </div>
            
            <div>
              <p className="text-foreground text-sm leading-relaxed">
                I focus on creating user interfaces for apps and dashboards with great purpose, aesthetics, and user journey. I've helped startups and big tech companies launch products that millions of people use.
              </p>
            </div>
            
            <div>
              <p className="text-foreground text-sm leading-relaxed">
                I love building great functional content in the most beautiful form. A collection of my work. Showcases and behind the scenes. For more, check out my portfolio or get in touch.
              </p>
            </div>
            
            <div>
              <p className="text-muted-foreground text-sm leading-relaxed">
                I'm not just a pixel-pusher (but yes, I'm obsessive about that too). I'm your strategic collaborator who is as invested in your success as I am in delivering a great product.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default DesigningExperiencesSection;
