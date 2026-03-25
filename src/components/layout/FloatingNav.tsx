import { Link, useLocation } from "react-router-dom";
import { Home, Search, Heart, User, Stethoscope, Building2, FlaskConical, Pill, Scan, Glasses } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

const mainNavItems = [
  { name: "Home", href: "/", icon: Home },
  { name: "Doctors", href: "/doctors", icon: Stethoscope },
  { name: "Hospitals", href: "/hospitals", icon: Building2 },
  { name: "Profile", href: "/profile", icon: User },
];

const secondaryNavItems = [
  { name: "Labs", href: "/labs", icon: FlaskConical },
  { name: "Pharmacy", href: "/pharmacies", icon: Pill },
  { name: "Imaging", href: "/imaging", icon: Scan },
  { name: "Optical", href: "/optical", icon: Glasses },
];

export function FloatingNav() {
  const location = useLocation();
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div className="fixed bottom-8 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-4 w-full px-4 pointer-events-none">
      
      {/* Main Floating Dock */}
      <nav 
        className={cn(
          "pointer-events-auto flex items-center gap-2 px-6 py-3 bg-white/90 backdrop-blur-xl rounded-[40px] shadow-floating border border-white/40 transition-all duration-300 ease-out",
          isHovered ? "scale-105" : "scale-100"
        )}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {mainNavItems.map((item) => {
          const isActive = location.pathname === item.href || (item.href !== "/" && location.pathname.startsWith(item.href));
          const Icon = item.icon;
          
          return (
            <Link
              key={item.name}
              to={item.href}
              className="relative group flex flex-col items-center justify-center w-12 h-12 md:w-14 md:h-14 transition-all"
            >
              {isActive && (
                <div className="absolute inset-0 bg-active-gradient rounded-full opacity-100 scale-100 transition-all duration-300 shadow-md" />
              )}
              
              <Icon 
                className={cn(
                  "relative z-10 w-6 h-6 transition-colors duration-300",
                  isActive ? "text-white" : "text-muted group-hover:text-primary"
                )} 
                strokeWidth={isActive ? 2.5 : 2}
              />
              
              {/* Tooltip for desktop */}
              <span className="absolute -top-10 scale-0 group-hover:scale-100 transition-transform bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap opacity-0 group-hover:opacity-100">
                {item.name}
              </span>
            </Link>
          );
        })}

        <div className="w-px h-8 bg-gray-200 mx-2 hidden md:block" />

        {/* Secondary items - Hidden on small mobile, visible on desktop/tablet */}
        <div className="hidden md:flex items-center gap-2">
            {secondaryNavItems.map((item) => {
             const isActive = location.pathname.startsWith(item.href);
             const Icon = item.icon;
             return (
                <Link
                key={item.name}
                to={item.href}
                className="relative group flex flex-col items-center justify-center w-10 h-10 transition-all"
                >
                <div className={cn(
                    "absolute inset-0 rounded-full transition-all duration-300",
                    isActive ? "bg-active-gradient opacity-100" : "bg-gray-100 opacity-0 group-hover:opacity-100"
                )} />
                <Icon 
                    className={cn(
                    "relative z-10 w-5 h-5 transition-colors duration-300",
                    isActive ? "text-white" : "text-muted group-hover:text-primary"
                    )} 
                    strokeWidth={2}
                />
                </Link>
             )
            })}
        </div>
      </nav>
    </div>
  );
}
