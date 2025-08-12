import logoImage from "@assets/TM_1754975120206.png";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-16 h-16", 
    lg: "w-20 h-20"
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizes[size]} mr-3 flex-shrink-0 bg-white/15 backdrop-blur-sm rounded-lg p-2 border border-white/25 shadow-lg`}>
        <img 
          src={logoImage}
          alt="SukuSuku.ai - From Script to Screen. With AI"
          className="w-full h-full object-contain filter brightness-110 contrast-125"
        />
      </div>
      
      <span className="text-white font-bold text-xl tracking-tight">
        SukuSuku<span className="text-suku-red">.ai</span>
      </span>
    </div>
  );
}

export function LogoIcon({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-12 h-12",
    md: "w-16 h-16", 
    lg: "w-20 h-20"
  };

  return (
    <div className={`${sizes[size]} ${className} flex-shrink-0 bg-white/15 backdrop-blur-sm rounded-lg p-2 border border-white/25 shadow-lg`}>
      <img 
        src={logoImage}
        alt="SukuSuku.ai Logo"
        className="w-full h-full object-contain filter brightness-110 contrast-125"
      />
    </div>
  );
}