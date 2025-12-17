const AnimatedBackground = () => {
  return (
    <>
      {/* Grid Lines Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Subtle Animated Blurred Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-gradient-to-br from-[hsl(var(--gradient-blue))] to-[hsl(var(--gradient-purple))] rounded-full opacity-[0.08] blur-[100px] animate-pulse-glow"
          style={{ animationDuration: '8s' }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-gradient-to-br from-[hsl(var(--gradient-purple))] to-[hsl(var(--gradient-pink))] rounded-full opacity-[0.06] blur-[100px] animate-pulse-glow"
          style={{ animationDuration: '10s', animationDelay: '2s' }}
        />
      </div>
    </>
  );
};

export default AnimatedBackground;
