import logoImage from "@assets/TM_1755576132238.png";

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
    <div className={`flex items-center ${className} group`}>
      <div className={`${sizes[size]} mr-4 flex-shrink-0 transition-all duration-300 group-hover:scale-105`}>
        <img 
          src={logoImage}
          alt="SukuSuku.ai - From Script to Screen. With AI"
          className="w-full h-full object-contain transition-all duration-300 group-hover:brightness-110"
        />
      </div>
      
      <span className="text-white font-bold text-xl tracking-tight transition-all duration-300 group-hover:text-gray-100">
        SukuSuku<span className="text-suku-red transition-colors duration-300 group-hover:text-red-400">.ai</span>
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
    <div className={`${sizes[size]} ${className} flex-shrink-0`}>
      <img 
        src={logoImage}
        alt="SukuSuku.ai Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}