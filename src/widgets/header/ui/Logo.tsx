const LiveDot = () => {
  return (
    <div className="relative flex items-center justify-center w-3 h-3 animate-fade-in">
      <div className="absolute w-2 h-2 bg-accent-foreground rounded-full" />
      <div className="absolute w-full h-full bg-accent-foreground rounded-full opacity-60 animate-wave" />
      <div
        className="absolute w-full h-full bg-accent-foreground rounded-full opacity-60 animate-wave"
        style={{ animationDelay: '2.5s' }}
      />
    </div>
  );
};

const Logo = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <LiveDot />
      <span className="text-xl font-semibold text-gray-800 dark:text-white">
        Nazdar Dev
      </span>
    </div>
  );
};

export default Logo;