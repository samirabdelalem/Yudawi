import { Link, useLocation } from "react-router-dom";
import { Search, Menu, User, Heart, Stethoscope, MapPin, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState } from "react";
import { useLocationContext } from "@/context/LocationContext";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
  DropdownMenuLabel,
  DropdownMenuSub,
  DropdownMenuSubTrigger,
  DropdownMenuSubContent,
} from "@/components/ui/dropdown-menu";

const navItems = [
  { name: "Home", href: "/" },
  { name: "Doctors", href: "/search?type=DOCTOR" },
  { name: "Hospitals", href: "/search?type=HOSPITAL" },
  { name: "Labs", href: "/search?type=LAB" },
  { name: "Pharmacies", href: "/search?type=PHARMACY" },
  { name: "Imaging", href: "/search?type=IMAGING" },
  { name: "Optical", href: "/search?type=OPTICAL" },
];

const countries = [
  {
    name: "Egypt",
    code: "EG",
    flag: "https://flagcdn.com/w40/eg.png",
    cities: [
      "Cairo", "Giza", "Alexandria", "Dakahlia", "Sharqia", "Beheira", "Qalyubia", "Gharbia", "Menofia", "Kafr El-Sheikh", 
      "Damietta", "Port Said", "Ismailia", "Suez", "Fayoum", "Beni Suef", "Minya", "Asyut", "Sohag", "Qena", "Luxor", "Aswan"
    ]
  },
  {
    name: "Saudi Arabia",
    code: "SA",
    flag: "https://flagcdn.com/w40/sa.png",
    cities: [
      "Riyadh", "Jeddah", "Mecca", "Medina", "Dammam", "Khobar", "Tabuk", "Abha", "Taif", "Hail", "Najran", "Jazan"
    ]
  }
];

export function Navbar() {
  const location = useLocation();
  const { country: selectedCountry, city: selectedCity, setCountry: setSelectedCountry, setCity: setSelectedCity } = useLocationContext();

  return (
    <header className="sticky top-0 z-50 w-full border-b border-white/10 bg-white/80 backdrop-blur-xl supports-[backdrop-filter]:bg-white/60 shadow-sm">
      <div className="container flex h-20 items-center justify-between">
        {/* Logo */}
        <div className="flex items-center gap-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
               <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-gray-900 leading-none">
                Yudawi
                </span>
                <span className="text-xs text-muted-foreground">
                National Health Directory
                </span>
            </div>
          </Link>
          
          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-1 ml-8">
            {navItems.map((item) => {
              const isActive = location.pathname === item.href || location.search.includes(item.href.split('?')[1]);
              return (
                <Link
                  key={item.name}
                  to={item.href}
                    className={cn(
                    "px-4 py-2 rounded-xl text-sm font-bold transition-all duration-200",
                    isActive 
                      ? "bg-primary/10 text-primary" 
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  )}
                >
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-3">
          
          {/* Location Dropdown - Separate Country and City */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="sm" className="hidden lg:flex items-center gap-2 text-gray-600 hover:text-primary rounded-xl px-3 border-2 border-gray-200 hover:border-gray-300 bg-gray-100 hover:bg-gray-200">
                <div className="flex flex-col items-end text-right leading-none mr-1">
                    <span className="text-xs font-black text-gray-800">{selectedCountry}, {selectedCity}</span>
                </div>
                <div className="px-1">
                    <img src={countries.find(c => c.name === selectedCountry)?.flag} alt={selectedCountry} className="w-6 h-4 object-cover rounded-sm" />
                </div>
                <ChevronDown className="h-3 w-3 text-gray-400" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-[340px] p-2 rounded-3xl">
               <div className="flex">
                 {/* Country Selection Column */}
                 <div className="w-[120px] border-r pr-2 bg-gray-50/50 rounded-l-3xl">
                   <DropdownMenuLabel className="text-xs text-muted-foreground mb-1">Country</DropdownMenuLabel>
                   {countries.map((country) => (
                     <div 
                       key={country.name}
                       className={cn(
                         "px-2 py-1.5 text-sm rounded-md cursor-pointer transition-colors mb-1 flex items-center gap-2",
                         selectedCountry === country.name ? "bg-primary/10 text-primary font-bold" : "hover:bg-gray-100 text-gray-700"
                       )}
                       onClick={() => {
                         setSelectedCountry(country.name);
                         // Set default city based on country
                         if (country.name === "Egypt") setSelectedCity("Cairo");
                         if (country.name === "Saudi Arabia") setSelectedCity("Riyadh");
                       }}
                     >
                       <img src={country.flag} alt={country.name} className="w-5 h-3.5 object-cover rounded-[2px]" />
                       {country.name}
                     </div>
                   ))}
                 </div>
                 
                 {/* City Selection Column */}
                 <div className="flex-1 pl-2">
                   <DropdownMenuLabel className="text-xs text-muted-foreground mb-1 pl-2">Select City</DropdownMenuLabel>
                   <div className="max-h-60 overflow-y-auto pr-1">
                     <DropdownMenuItem 
                       className="cursor-pointer font-bold text-primary bg-primary/5 mb-1"
                       onClick={() => setSelectedCity("All Cities")}
                     >
                       All Cities
                       {selectedCity === "All Cities" && (
                         <span className="ml-auto text-primary text-xs font-bold">✓</span>
                       )}
                     </DropdownMenuItem>
                     {countries.find(c => c.name === selectedCountry)?.cities.map((city) => (
                       <DropdownMenuItem 
                         key={city} 
                         className="cursor-pointer"
                         onClick={() => setSelectedCity(city)}
                       >
                         {city}
                         {selectedCity === city && (
                           <span className="ml-auto text-primary text-xs font-bold">✓</span>
                         )}
                       </DropdownMenuItem>
                     ))}
                   </div>
                 </div>
               </div>
            </DropdownMenuContent>
          </DropdownMenu>

          <div className="h-6 w-px bg-gray-200 hidden lg:block mx-1" />

          <Button variant="ghost" size="icon" className="text-gray-500 hover:text-primary hover:bg-primary/5 rounded-full">
            <Search className="h-5 w-5" />
          </Button>
          
          <Link to="/profile/favorites">
            <Button variant="ghost" size="icon" className="hidden sm:flex text-gray-500 hover:text-red-500 hover:bg-red-50 rounded-full">
              <Heart className="h-5 w-5" />
            </Button>
          </Link>

          <div className="h-6 w-px bg-gray-200 hidden sm:block mx-1" />

          <Link to="/auth/login">
            <Button variant="default" className="hidden sm:flex rounded-xl px-6 bg-gray-900 text-white hover:bg-primary shadow-lg hover:shadow-primary/25 transition-all">
              Sign In
            </Button>
          </Link>

          <Button variant="ghost" size="icon" className="md:hidden text-gray-700">
            <Menu className="h-6 w-6" />
          </Button>
        </div>
      </div>
    </header>
  );
}
