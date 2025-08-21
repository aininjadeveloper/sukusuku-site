import logoImage from "@assets/TM (1)_1755752424157.png";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-10 h-10",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };

  return (
    <div className={`flex items-center ${className} group`}>
      <div className={`${sizes[size]} mr-3 flex-shrink-0 transition-all duration-300 group-hover:scale-105`}>
        <img 
          src={logoImage}
          alt="SukuSuku™.ai Company Logo"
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
    sm: "w-10 h-10",
    md: "w-12 h-12", 
    lg: "w-16 h-16"
  };

  return (
    <div className={`${sizes[size]} ${className} flex-shrink-0`}>
      <img 
        src={logoImage}
        alt="SukuSuku™.ai Company Logo"
        className="w-full h-full object-contain"
      />
    </div>
  );
}