const AnimatedBackground = () => {
  return (
    <>
      {/* Grid Lines Background */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-40">
        <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="hsl(var(--border))" strokeWidth="0.5" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>


    </>
  );
};

export default AnimatedBackground;
