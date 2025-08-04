import logoImage from "@assets/sukusuku final logo_1754277717600.jpeg";

interface LogoProps {
  className?: string;
  size?: "sm" | "md" | "lg";
}

export default function Logo({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-12 h-12"
  };

  return (
    <div className={`flex items-center ${className}`}>
      <img 
        src={logoImage}
        alt="SukuSuku.ai Logo"
        className={`${sizes[size]} mr-3 object-contain`}
      />
      
      <span className="text-white font-bold text-xl tracking-tight">
        sukusuku<span className="text-suku-red">.ai</span>
      </span>
    </div>
  );
}

export function LogoIcon({ className = "", size = "md" }: LogoProps) {
  const sizes = {
    sm: "w-8 h-8",
    md: "w-10 h-10", 
    lg: "w-12 h-12"
  };

  return (
    <img 
      src={logoImage}
      alt="SukuSuku.ai Logo"
      className={`${sizes[size]} ${className} object-contain`}
    />
  );
}