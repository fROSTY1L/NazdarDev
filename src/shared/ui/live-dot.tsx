type LiveDotVariant = "red" | "green";

interface LiveDotProps {
  variant?: LiveDotVariant;
}

const LiveDot = ({ variant = "green" }: LiveDotProps) => {
  const color =
    variant === "red" ? "bg-accent-foreground" : "bg-emerald-500";

  return (
    <div className="relative flex items-center justify-center w-3 h-3 animate-fade-in">
      <div className={`absolute w-2 h-2 rounded-full ${color}`} />
      <div
        className={`absolute w-full h-full rounded-full opacity-60 animate-wave ${color}`}
      />
      <div
        className={`absolute w-full h-full rounded-full opacity-60 animate-wave ${color}`}
        style={{ animationDelay: "2.5s" }}
      />
    </div>
  );
};

export default LiveDot;