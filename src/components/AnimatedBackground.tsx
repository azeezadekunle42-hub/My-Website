const AnimatedBackground = () => {
  return (
    <>
      {/* Grid Lines */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-30">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
              <path 
                d="M 40 0 L 0 0 0 40" 
                fill="none" 
                stroke="hsl(var(--muted-foreground) / 0.2)" 
                strokeWidth="0.5"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Animated Blurred Blobs */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div 
          className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full blur-3xl animate-pulse-glow"
          style={{ 
            background: 'linear-gradient(135deg, hsl(var(--gradient-blue) / 0.3), hsl(var(--gradient-purple) / 0.3))',
            animationDuration: '4s' 
          }}
        />
        <div 
          className="absolute bottom-1/4 right-1/4 w-[600px] h-[600px] rounded-full blur-3xl animate-pulse-glow"
          style={{ 
            background: 'linear-gradient(135deg, hsl(var(--gradient-purple) / 0.3), hsl(var(--gradient-pink) / 0.3))',
            animationDuration: '5s',
            animationDelay: '1s' 
          }}
        />
        <div 
          className="absolute top-1/2 right-1/3 w-[400px] h-[400px] rounded-full blur-3xl animate-pulse-glow"
          style={{ 
            background: 'linear-gradient(135deg, hsl(var(--gradient-pink) / 0.2), hsl(var(--gradient-orange) / 0.2))',
            animationDuration: '6s',
            animationDelay: '2s' 
          }}
        />
      </div>
    </>
  );
};

export default AnimatedBackground;
