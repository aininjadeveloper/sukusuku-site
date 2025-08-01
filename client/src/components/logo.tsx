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
      <svg 
        className={`${sizes[size]} mr-3`}
        viewBox="0 0 40 40" 
        fill="none" 
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* AI Brain/Neural Network Symbol */}
        <circle cx="20" cy="20" r="18" fill="url(#gradient1)" stroke="#F40009" strokeWidth="2"/>
        
        {/* Neural Network Nodes */}
        <circle cx="12" cy="12" r="2" fill="#FFFFFF"/>
        <circle cx="28" cy="12" r="2" fill="#FFFFFF"/>
        <circle cx="20" cy="20" r="2.5" fill="#F40009"/>
        <circle cx="12" cy="28" r="2" fill="#FFFFFF"/>
        <circle cx="28" cy="28" r="2" fill="#FFFFFF"/>
        
        {/* Connection Lines */}
        <line x1="12" y1="12" x2="20" y2="20" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
        <line x1="28" y1="12" x2="20" y2="20" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
        <line x1="20" y1="20" x2="12" y2="28" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
        <line x1="20" y1="20" x2="28" y2="28" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
        
        {/* Creative Spark */}
        <path d="M20 8 L22 12 L26 10 L24 14 L28 16 L24 18 L26 22 L22 20 L20 24 L18 20 L14 22 L16 18 L12 16 L16 14 L14 10 L18 12 Z" 
              fill="#F40009" opacity="0.6"/>
        
        <defs>
          <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#1a1a1a"/>
            <stop offset="100%" stopColor="#0a0a0a"/>
          </linearGradient>
        </defs>
      </svg>
      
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
    <svg 
      className={`${sizes[size]} ${className}`}
      viewBox="0 0 40 40" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* AI Brain/Neural Network Symbol */}
      <circle cx="20" cy="20" r="18" fill="url(#gradient1)" stroke="#F40009" strokeWidth="2"/>
      
      {/* Neural Network Nodes */}
      <circle cx="12" cy="12" r="2" fill="#FFFFFF"/>
      <circle cx="28" cy="12" r="2" fill="#FFFFFF"/>
      <circle cx="20" cy="20" r="2.5" fill="#F40009"/>
      <circle cx="12" cy="28" r="2" fill="#FFFFFF"/>
      <circle cx="28" cy="28" r="2" fill="#FFFFFF"/>
      
      {/* Connection Lines */}
      <line x1="12" y1="12" x2="20" y2="20" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
      <line x1="28" y1="12" x2="20" y2="20" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
      <line x1="20" y1="20" x2="12" y2="28" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
      <line x1="20" y1="20" x2="28" y2="28" stroke="#F40009" strokeWidth="1.5" opacity="0.8"/>
      
      {/* Creative Spark */}
      <path d="M20 8 L22 12 L26 10 L24 14 L28 16 L24 18 L26 22 L22 20 L20 24 L18 20 L14 22 L16 18 L12 16 L16 14 L14 10 L18 12 Z" 
            fill="#F40009" opacity="0.6"/>
      
      <defs>
        <linearGradient id="gradient1" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1a1a1a"/>
          <stop offset="100%" stopColor="#0a0a0a"/>
        </linearGradient>
      </defs>
    </svg>
  );
}