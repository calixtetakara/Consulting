import { useEffect, useState } from "react";

type LoaderProps = {
  loading: boolean;
};

export default function Loader({ loading }: LoaderProps) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!loading) {
      const timer = setTimeout(() => setVisible(false), 300);
      return () => clearTimeout(timer);
    }
    setVisible(true);
  }, [loading]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-white/90 backdrop-blur-sm z-50 transition-opacity duration-300">
      {/* Cercle tournant avec gradient */}
      <div className="relative w-16 h-16">
        <div className="absolute inset-0 rounded-full border-4 border-gray-200" />
        <div className="absolute inset-0 rounded-full border-4 border-t-[#335299] border-r-[#335299] border-b-transparent border-l-transparent animate-spin" />
      </div>
      <p className="mt-6 text-[#335299] font-medium tracking-wide animate-pulse">
        Chargement
        <span className="inline-flex ml-1">
          <span className="animate-bounce delay-0">.</span>
          <span className="animate-bounce delay-100">.</span>
          <span className="animate-bounce delay-200">.</span>
        </span>
      </p>
    </div>
  );
}