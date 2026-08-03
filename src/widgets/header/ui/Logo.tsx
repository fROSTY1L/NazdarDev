import LiveDot from "@/shared/ui/live-dot";

const Logo = () => {
  return (
    <div className="flex items-center justify-center gap-2">
      <LiveDot variant="red"/>
      <span className="text-xl font-semibold text-gray-800 dark:text-white">
        Nazdar Dev
      </span>
    </div>
  );
};

export default Logo;