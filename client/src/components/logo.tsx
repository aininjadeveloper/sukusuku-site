import logoImage from "@assets/TM (1)_1755752424157.png";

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
      <div className={`${sizes[size]} mr-5 flex-shrink-0 transition-all duration-300 group-hover:scale-105 relative`}>
        <div className="absolute inset-0 bg-suku-bg rounded-lg"></div>
        <img 
          src={logoImage}
          alt="SukuSuku™.ai Company Logo"
          className="w-full h-full object-contain relative z-10 transition-all duration-300 group-hover:brightness-110"
          style={{
            filter: 'drop-shadow(0 0 0 transparent)',
            mixBlendMode: 'normal'
          }}
        />
      </div>
      
      <div className="flex items-start gap-1">
        <span className="text-white font-bold text-3xl tracking-tight transition-all duration-300 group-hover:text-gray-100">
          SukuSuku<span className="text-suku-red transition-colors duration-300 group-hover:text-red-400">.ai</span>
        </span>
        <sup className="text-sm font-bold text-white/90 leading-none mt-1 transition-all duration-300 group-hover:text-white">
          ™
        </sup>
      </div>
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
    <div className={`${sizes[size]} ${className} flex-shrink-0 relative`}>
      <div className="absolute inset-0 bg-suku-bg rounded-lg"></div>
      <img 
        src={logoImage}
        alt="SukuSuku™.ai Company Logo"
        className="w-full h-full object-contain relative z-10"
        style={{
          filter: 'drop-shadow(0 0 0 transparent)',
          mixBlendMode: 'normal'
        }}
      />
    </div>
  );
}