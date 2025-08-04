import logoImage from "@assets/sukusuku final logo_1754277717600.jpeg";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-14 h-14", 
    lg: "w-18 h-18"
  };

  return (
    <div className={`flex items-center ${className}`}>
      <div className={`${sizes[size]} mr-3 bg-white rounded-lg p-1 shadow-lg`}>
        <img 
          src={logoImage}
          alt="SukuSuku.ai Logo"
          className="w-full h-full object-contain"
        />
      </div>
      
      <span className="text-white font-bold text-xl tracking-tight">
        sukusuku<span className="text-suku-red">.ai</span>
      </span>
    </div>
  );
}

export function LogoIcon({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-14 h-14", 
    lg: "w-18 h-18"
  };

  return (
    <div className={`${sizes[size]} ${className} bg-white rounded-lg p-1 shadow-lg`}>
      <img 
        src={logoImage}
        alt="SukuSuku.ai Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}