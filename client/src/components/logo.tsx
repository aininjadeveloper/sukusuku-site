import logoImage from "@assets/TM_1754975120206.png";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-16 h-16",
    md: "w-20 h-20", 
    lg: "w-24 h-24"
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizes[size]} mr-4 flex-shrink-0 bg-white/20 backdrop-blur-sm rounded-xl p-3 border border-white/30 shadow-lg`}>
        <img 
          src={logoImage}
          alt="SukuSuku.ai - From Script to Screen. With AI"
          className="w-full h-full object-contain filter brightness-125 contrast-150 saturate-110"
        />
      </div>
      
      <span className="text-white font-bold text-2xl tracking-tight drop-shadow-lg text-shadow-lg">
        <span className="filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">SukuSuku</span><span className="text-suku-red filter drop-shadow-[0_2px_4px_rgba(0,0,0,0.8)]">.ai</span>
      </span>
    </div>
  );
}

export function LogoIcon({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-16 h-16",
    md: "w-20 h-20", 
    lg: "w-24 h-24"
  };

  return (
    <div className={`${sizes[size]} ${className} flex-shrink-0 bg-white/20 backdrop-blur-sm rounded-xl p-3 border border-white/30 shadow-lg`}>
      <img 
        src={logoImage}
        alt="SukuSuku.ai Logo"
        className="w-full h-full object-contain filter brightness-125 contrast-150 saturate-110"
      />
    </div>
  );
}