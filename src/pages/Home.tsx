import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Search, MapPin, Star, Heart, Building2, FlaskConical, Pill, Scan, Glasses, Stethoscope, ChevronDown, UserSearch, Building, Clock, Truck, Bed, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { governorates, featuredProviders } from "@/data/mock";
import { cn, formatCurrency } from "@/lib/utils";
import { useLocationContext } from "@/context/LocationContext";

// Moved outside component to be reusable
const tabs = [
  { id: "DOCTOR", label: "Doctor", icon: Stethoscope },
  { id: "HOSPITAL", label: "Hospital", icon: Building2 },
  { id: "LAB", label: "Lab", icon: FlaskConical },
  { id: "PHARMACY", label: "Pharmacy", icon: Pill },
  { id: "IMAGING", label: "Imaging", icon: Scan },
  { id: "OPTICAL", label: "Optical", icon: Glasses },
];

const getProviderIcon = (type: string) => {
  switch (type) {
    case "DOCTOR": return "👨‍⚕️";
    case "HOSPITAL": return "🏥";
    case "LAB": return "🧪";
    case "PHARMACY": return "💊";
    case "IMAGING": return "📷";
    case "OPTICAL": return "👓";
    default: return "👨‍⚕️";
  }
};

const getProviderLabel = (tab: string) => {
  return tabs.find(t => t.id === tab)?.label + "s";
};

// Reusable Provider Card Component
function ProviderCard({ provider }: { provider: any }) {
  return (
    <Card className="border-0 shadow-soft hover:shadow-soft-lg transition-all duration-500 rounded-3xl overflow-visible bg-white group h-full flex flex-col pt-12 relative mt-12">
      <CardContent className="p-0 flex-1 flex flex-col">
        {/* Floating Avatar & Rating */}
        <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 w-full font-['Tajawal']">
          <div className="bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full shadow-md border border-gray-100 flex items-center gap-1 text-xs font-bold text-[#1E293B] mb-2 transform translate-y-2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
            {provider.rating} <span className="text-gray-400 font-normal">({provider.reviewCount})</span>
          </div>
          <div className="w-24 h-24 rounded-full bg-white p-1 shadow-xl relative group-hover:scale-105 transition-transform duration-300">
            <div className="w-full h-full rounded-full overflow-hidden bg-gray-50 flex items-center justify-center relative">
              {provider.images && provider.images[0] ? (
                <img src={provider.images[0]} alt={provider.name} className="w-full h-full object-cover" />
              ) : (
                <div className="text-4xl">{getProviderIcon(provider.type)}</div>
              )}
            </div>
            <button className="absolute bottom-0 right-0 w-8 h-8 rounded-full bg-white shadow-md border border-gray-100 flex items-center justify-center text-gray-400 hover:text-red-500 hover:bg-red-50 transition-colors z-20">
              <Heart className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="px-5 pb-5 pt-14 flex-1 flex flex-col text-center">
          {/* Info */}
          <div className="mb-4">
            <Link to={`/provider/${provider.id}`} className="group/name">
              <h3 className="font-bold text-lg text-[#1E293B] leading-tight group-hover/name:text-primary transition-colors hover:underline text-center">
                {provider.isVerified && (
                  <div className="inline-flex align-middle mr-1 relative group/verified cursor-pointer" title="Verified Account">
                    <CheckCircle2 className="h-4 w-4 text-blue-500 fill-blue-50" />
                    {/* Tooltip */}
                    <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 px-2 py-1 bg-gray-900 text-white text-[10px] rounded opacity-0 group-hover/verified:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                      Verified Account
                      <div className="absolute top-full left-1/2 -translate-x-1/2 border-4 border-transparent border-t-gray-900"></div>
                    </div>
                  </div>
                )}
                <span className="align-middle">{provider.name}</span>
              </h3>
            </Link>
            <p className="text-primary font-medium text-xs mt-1">{provider.specialty || provider.specialties?.[0] || provider.type}</p>

            <div className="flex items-center justify-center gap-1 text-xs text-[#6C717B] mt-2 font-medium font-['Tajawal']">
              <span className="fi fi-eg rounded-[2px] shadow-sm"></span>
              <span>Egypt</span>
              <span className="text-gray-300">•</span>
              <span>{provider.city}</span>
            </div>
          </div>

          {/* Stats Grid - Dynamic based on type */}
          <div className="grid grid-cols-3 gap-2 mb-4 font-['Tajawal']">
            <div className="bg-secondary/30 rounded-xl p-2 text-center group-hover:bg-primary/5 transition-colors">
              <div className="flex items-center justify-center gap-1 text-accent font-bold text-sm">
                <Star className="h-3 w-3 fill-current" />
                {provider.rating}
              </div>
              <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Rating</div>
            </div>

            {/* Middle Stat */}
            <div className="bg-secondary/30 rounded-xl p-2 text-center group-hover:bg-primary/5 transition-colors">
              {provider.type === "DOCTOR" ? (
                <>
                  <div className="font-bold text-[#1E293B] text-sm">{provider.experience}y</div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Exp</div>
                </>
              ) : provider.type === "HOSPITAL" ? (
                <>
                  <div className="font-bold text-[#1E293B] text-sm">{provider.beds || "N/A"}</div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Beds</div>
                </>
              ) : provider.type === "PHARMACY" ? (
                <>
                  <div className="font-bold text-[#1E293B] flex justify-center"><Truck className="h-3.5 w-3.5" /></div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Delivery</div>
                </>
              ) : provider.type === "LAB" ? (
                <>
                  <div className="font-bold text-[#1E293B] flex justify-center"><FlaskConical className="h-3.5 w-3.5" /></div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Tests</div>
                </>
              ) : provider.type === "IMAGING" ? (
                <>
                  <div className="font-bold text-[#1E293B] flex justify-center"><Scan className="h-3.5 w-3.5" /></div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Scans</div>
                </>
              ) : provider.type === "OPTICAL" ? (
                <>
                  <div className="font-bold text-[#1E293B] flex justify-center"><Glasses className="h-3.5 w-3.5" /></div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Frames</div>
                </>
              ) : (
                <>
                  <div className="font-bold text-[#1E293B] text-xs">Verified</div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Status</div>
                </>
              )}
            </div>

            {/* Right Stat */}
            <div className="bg-secondary/30 rounded-xl p-2 text-center group-hover:bg-primary/5 transition-colors">
              {provider.waitTimeMin ? (
                <>
                  <div className="font-bold text-[#1E293B] text-sm">~{provider.waitTimeMin}m</div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Wait</div>
                </>
              ) : (
                <>
                  <div className="font-bold text-[#1E293B] flex justify-center"><Clock className="h-3.5 w-3.5" /></div>
                  <div className="text-[9px] text-[#6C717B] uppercase tracking-wider mt-0.5">Open</div>
                </>
              )}
            </div>
          </div>

          {/* Action */}
          <div className="flex items-center justify-between pt-2 mt-auto border-t border-gray-50 font-['Tajawal']">
            <div className="text-left">
              <p className="text-[9px] text-[#6C717B] uppercase tracking-wider font-bold">
                {provider.type === "DOCTOR" ? "Consultation starts from" : "Start from"}
              </p>
              <p className="font-bold text-sm text-[#1E293B]">
                {provider.consultFee ? formatCurrency(provider.consultFee) : "N/A"}
              </p>
            </div>
            <Link to={`/provider/${provider.id}`}>
              <Button size="sm" className="rounded-full px-4 h-8 bg-primary hover:bg-primary-700 text-white shadow-md group-hover:shadow-primary/30 transition-all duration-300 text-[10px] font-bold">
                View Profile
              </Button>
            </Link>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Reusable Section Component
function ProviderSection({ type }: { type: string }) {
  const { country } = useLocationContext();
  const providers = featuredProviders.filter(p => p.type === type && p.country === country).slice(0, 6); // Show top 6

  if (providers.length === 0) return null;

  return (
    <section className="space-y-8">
      <div className="flex items-end justify-between px-2">
        <h2 className="text-3xl md:text-4xl font-bold text-[#1E293B]">Top Rated <span className="text-primary">{getProviderLabel(type)}</span></h2>
        <Link to={`/search?type=${type}`}>
          <Button variant="ghost" className="text-[#6C717B] hover:text-primary">View All</Button>
        </Link>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6 gap-3">
        {providers.map((provider) => (
          <ProviderCard key={provider.id} provider={provider} />
        ))}
      </div>
    </section>
  );
}

export function Home() {
  const navigate = useNavigate();
  const { country } = useLocationContext();
  const [activeTab, setActiveTab] = useState("DOCTOR");
  const [searchParams, setSearchParams] = useState({
    specialty: "",
    city: "",
    area: "",
    name: ""
  });

  const handleSearch = () => {
    const params = new URLSearchParams();
    params.append("type", activeTab);
    if (searchParams.specialty) params.append("specialty", searchParams.specialty);
    if (searchParams.city) params.append("city", searchParams.city);
    if (searchParams.area) params.append("area", searchParams.area);
    if (searchParams.name) params.append("query", searchParams.name);
    
    navigate(`/search?${params.toString()}`);
  };

  return (
    <div className="flex flex-col w-full bg-background">
      {/* Hero Section */}
      <section className="relative min-h-[60vh] flex flex-col justify-center items-center px-4 pt-4 pb-2 overflow-hidden">
        <div className="absolute inset-0 bg-hero-gradient" />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="container relative z-10 flex flex-col items-center text-center space-y-6 max-w-5xl font-['Tajawal']">
          <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-1000">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight text-white drop-shadow-sm !text-white">
              {country === "Saudi Arabia" ? "Saudi Arabia Medical Directory" : "Egypt Medical Directory"}
            </h1>
            <p className="text-xl md:text-2xl text-white/80 font-light max-w-2xl mx-auto !text-white/80">
              The national directory for verified healthcare providers.
            </p>
          </div>

          {/* Smart Search Card */}
          <div className="w-full max-w-4xl bg-white/10 backdrop-blur-2xl rounded-[32px] p-6 border border-white/20 shadow-2xl animate-in zoom-in-95 duration-700 delay-200">
            
            {/* Tabs */}
            <div className="flex justify-center gap-2 mb-4 overflow-x-auto scrollbar-hide pb-2">
              {tabs.map((tab) => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={cn(
                      "flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold transition-all duration-300 whitespace-nowrap",
                      activeTab === tab.id
                        ? "bg-white text-primary shadow-md scale-105"
                        : "text-white/80 hover:bg-white/10 hover:text-white"
                    )}
                  >
                    <Icon className={cn("h-4 w-4", activeTab === tab.id ? "text-primary" : "text-white/80")} />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Search Inputs Grid - Layout based on Category */}
            <div className="bg-white rounded-2xl p-3 shadow-inner grid grid-cols-1 md:grid-cols-6 gap-2">
               
               {/* 1. Select Specialty (Only for Doctor & Hospital) */}
               {["DOCTOR", "HOSPITAL"].includes(activeTab) && (
                 <div className="relative group col-span-1 md:col-span-2">
                    <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
                      <Stethoscope className="h-4 w-4" />
                    </div>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <button className="w-full h-10 pl-10 pr-8 rounded-xl bg-secondary hover:bg-secondary/80 focus:bg-white border border-transparent focus:border-primary/20 outline-none text-xs font-bold text-[#1E293B] flex items-center justify-between transition-all">
                          <span className="truncate">{searchParams.specialty ? searchParams.specialty.charAt(0).toUpperCase() + searchParams.specialty.slice(1) : "Select Specialty"}</span>
                          <ChevronDown className="h-3 w-3 text-gray-400" />
                        </button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent className="w-[280px]">
                        {["Cardiology", "Dermatology", "Dentistry", "Neurology", "Orthopedics", "Pediatrics"].map((spec) => (
                          <DropdownMenuItem key={spec} onClick={() => setSearchParams({...searchParams, specialty: spec.toLowerCase()})} className="cursor-pointer">
                            {spec}
                          </DropdownMenuItem>
                        ))}
                      </DropdownMenuContent>
                    </DropdownMenu>
                 </div>
               )}
               
               {/* 2. Select City */}
               <div className={cn(
                 "relative group col-span-1",
                 ["DOCTOR", "HOSPITAL"].includes(activeTab) ? "md:col-span-2" : "md:col-span-3"
               )}>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="w-full h-10 pl-10 pr-8 rounded-xl bg-secondary hover:bg-secondary/80 focus:bg-white border border-transparent focus:border-primary/20 outline-none text-xs font-bold text-[#1E293B] flex items-center justify-between transition-all">
                        <span className="truncate">{searchParams.city || "Select City"}</span>
                        <ChevronDown className="h-3 w-3 text-gray-400" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[280px] max-h-[300px] overflow-y-auto">
                      <DropdownMenuItem onClick={() => setSearchParams({...searchParams, city: ""})} className="cursor-pointer font-bold text-primary">
                        Select City
                      </DropdownMenuItem>
                      {governorates.map(gov => (
                        <DropdownMenuItem key={gov.name} onClick={() => setSearchParams({...searchParams, city: gov.name})} className="cursor-pointer">
                          {gov.name}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
               </div>

               {/* 3. Select Area/Center */}
               <div className={cn(
                 "relative group col-span-1",
                 ["DOCTOR", "HOSPITAL"].includes(activeTab) ? "md:col-span-2" : "md:col-span-3"
               )}>
                  <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none z-10">
                    <Building className="h-4 w-4" />
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <button className="w-full h-10 pl-10 pr-8 rounded-xl bg-secondary hover:bg-secondary/80 focus:bg-white border border-transparent focus:border-primary/20 outline-none text-xs font-bold text-[#1E293B] flex items-center justify-between transition-all">
                        <span className="truncate">{searchParams.area ? searchParams.area.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : "Select Area / Center"}</span>
                        <ChevronDown className="h-3 w-3 text-gray-400" />
                      </button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent className="w-[280px]">
                      <DropdownMenuItem onClick={() => setSearchParams({...searchParams, area: ""})} className="cursor-pointer font-bold text-primary">
                        Select Area / Center
                      </DropdownMenuItem>
                      {[
                        { value: "nasr-city", label: "Nasr City" },
                        { value: "maadi", label: "Maadi" },
                        { value: "new-cairo", label: "New Cairo" },
                        { value: "zamalek", label: "Zamalek" },
                        { value: "heliopolis", label: "Heliopolis" }
                      ].map((area) => (
                        <DropdownMenuItem key={area.value} onClick={() => setSearchParams({...searchParams, area: area.value})} className="cursor-pointer">
                          {area.label}
                        </DropdownMenuItem>
                      ))}
                    </DropdownMenuContent>
                  </DropdownMenu>
               </div>

               {/* 4. Search Button + Name Input Wrapper */}
               <div className="flex gap-2 col-span-1 md:col-span-6">
                   <div className="relative flex-1 group">
                      <div className="absolute left-3 top-1/2 -translate-y-1/2 text-primary pointer-events-none">
                        <UserSearch className="h-4 w-4" />
                      </div>
                      <input 
                        type="text"
                        value={searchParams.name}
                        onChange={(e) => setSearchParams({...searchParams, name: e.target.value})}
                        placeholder={
                          activeTab === "HOSPITAL" ? "Hospital Name..." : 
                          activeTab === "LAB" ? "Lab Name..." :
                          activeTab === "PHARMACY" ? "Pharmacy Name..." :
                          activeTab === "IMAGING" ? "Center Name..." :
                          activeTab === "OPTICAL" ? "Optical Shop Name..." :
                          "Doctor Name..."
                        }
                        className="w-full h-10 pl-10 pr-3 rounded-xl bg-secondary hover:bg-secondary/80 focus:bg-white border border-transparent focus:border-primary/20 outline-none text-xs font-medium text-[#1E293B] placeholder:text-[#6C717B] transition-all"
                      />
                   </div>
                   <Button onClick={handleSearch} size="sm" className="h-10 px-8 rounded-xl bg-primary hover:bg-primary-700 text-white shadow-md shadow-primary/20 text-xs font-bold transition-all transform hover:scale-105 active:scale-95 shrink-0">
                     Search
                   </Button>
               </div>
            </div>
          </div>


        </div>
      </section>

      {/* Main Content Area */}
      <div className="container pt-16 pb-20 space-y-24">
        
        {/* Render Sections for each provider type */}
        {["DOCTOR", "HOSPITAL", "LAB", "IMAGING", "PHARMACY"].map((type) => (
          <ProviderSection key={type} type={type} />
        ))}

      </div>
    </div>
  );
}
