import { useState, useEffect } from "react";
import { Filter, ChevronDown, MapPin, Star, Clock, Search, Heart, Stethoscope, Building2, FlaskConical, Pill, Scan, Glasses, Truck, CheckCircle2, UserSearch, Building, Bed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { featuredProviders } from "@/data/mock";
import { cn, formatCurrency } from "@/lib/utils";
import { useSearchParams, Link } from "react-router-dom";

export function SearchPage() {
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [searchParams] = useSearchParams();
  const type = searchParams.get("type") || "DOCTOR";
  const [filteredProviders, setFilteredProviders] = useState(featuredProviders);

  useEffect(() => {
    // Filter providers based on type param
    const filtered = featuredProviders.filter(p => p.type === type);
    setFilteredProviders(filtered);
  }, [type]);

  const getTypeLabel = (t: string) => {
    switch (t) {
      case "DOCTOR": return "Doctors";
      case "HOSPITAL": return "Hospitals";
      case "LAB": return "Labs";
      case "PHARMACY": return "Pharmacies";
      case "IMAGING": return "Imaging Centers";
      case "OPTICAL": return "Optical Shops";
      default: return "Providers";
    }
  };

  const getTypeIcon = (t: string) => {
    switch (t) {
        case "DOCTOR": return Stethoscope;
        case "HOSPITAL": return Building2;
        case "LAB": return FlaskConical;
        case "PHARMACY": return Pill;
        case "IMAGING": return Scan;
        case "OPTICAL": return Glasses;
        default: return Building2;
    }
  };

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

  const TypeIcon = getTypeIcon(type);

  return (
    <div className="bg-background min-h-screen">
      {/* Search Header Area */}
      <div className="bg-white border-b border-border py-8">
        <div className="container">
          <div className="flex flex-col md:flex-row gap-4 items-center">
            <div className="relative flex-1 w-full">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder={`Search ${getTypeLabel(type).toLowerCase()}...`}
                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-secondary/50 border-transparent focus:border-primary focus:bg-white transition-all outline-none text-[#1E293B]"
              />
            </div>
            <div className="relative w-full md:w-64">
              <MapPin className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <input 
                type="text" 
                placeholder="Location" 
                className="w-full h-14 pl-12 pr-4 rounded-2xl bg-secondary/50 border-transparent focus:border-primary focus:bg-white transition-all outline-none text-[#1E293B]"
              />
            </div>
            <Button className="h-14 px-8 rounded-2xl bg-primary hover:bg-primary-700 text-white shadow-lg shadow-primary/20 w-full md:w-auto">
              Search
            </Button>
          </div>
        </div>
      </div>

      <div className="container py-8 flex flex-col lg:flex-row gap-8">
        {/* Sidebar Filters */}
        <aside className={cn(
          "w-full lg:w-72 space-y-6 lg:block",
          filtersOpen ? "block" : "hidden"
        )}>
          <div className="flex items-center justify-between lg:hidden mb-4">
            <h2 className="text-xl font-bold text-[#1E293B]">Filters</h2>
            <Button variant="ghost" size="sm" onClick={() => setFiltersOpen(false)}>Close</Button>
          </div>
          
          <Card className="border-0 shadow-soft p-6 space-y-8 bg-white rounded-3xl">
            <div className="space-y-4">
              <h3 className="font-bold text-[#1E293B] flex items-center gap-2">
                <Filter className="h-4 w-4 text-primary" /> Filter Results
              </h3>
            </div>

            {type === "DOCTOR" && (
                <div className="space-y-4">
                <h3 className="font-bold text-[#1E293B]">Specialty</h3>
                <div className="space-y-3">
                    {["Cardiology", "Dermatology", "Dentistry", "Neurology", "Pediatrics"].map((spec) => (
                    <label key={spec} className="flex items-center gap-3 cursor-pointer group">
                        <input type="checkbox" className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary bg-gray-50" />
                        <span className="text-sm text-[#6C717B] group-hover:text-[#1E293B] transition-colors font-medium">{spec}</span>
                    </label>
                    ))}
                </div>
                </div>
            )}

            <div className="h-px bg-gray-100" />

            <div className="space-y-4">
              <h3 className="font-bold text-[#1E293B]">Availability</h3>
              <div className="space-y-3">
                <label className="flex items-center gap-3 cursor-pointer group">
                  <input type="checkbox" className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary bg-gray-50" />
                  <span className="text-sm text-[#6C717B] group-hover:text-[#1E293B] transition-colors font-medium">Available Today</span>
                </label>
                {type === "DOCTOR" && (
                    <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary bg-gray-50" />
                    <span className="text-sm text-[#6C717B] group-hover:text-[#1E293B] transition-colors font-medium">Video Consultation</span>
                    </label>
                )}
                {type === "PHARMACY" && (
                    <label className="flex items-center gap-3 cursor-pointer group">
                    <input type="checkbox" className="w-5 h-5 rounded-md border-gray-300 text-primary focus:ring-primary bg-gray-50" />
                    <span className="text-sm text-[#6C717B] group-hover:text-[#1E293B] transition-colors font-medium">Home Delivery</span>
                    </label>
                )}
              </div>
            </div>

            <div className="h-px bg-gray-100" />

            {(type === "DOCTOR" || type === "LAB" || type === "IMAGING") && (
                <div className="space-y-4">
                <h3 className="font-bold text-[#1E293B]">Price Range</h3>
                <div className="space-y-3">
                    {["Any", "< 200 EGP", "200 - 500 EGP", "> 500 EGP"].map((fee) => (
                    <label key={fee} className="flex items-center gap-3 cursor-pointer group">
                        <input type="radio" name="fee" className="w-5 h-5 border-gray-300 text-primary focus:ring-primary bg-gray-50" />
                        <span className="text-sm text-[#6C717B] group-hover:text-[#1E293B] transition-colors font-medium">{fee}</span>
                    </label>
                    ))}
                </div>
                </div>
            )}

            <Button className="w-full bg-[#1E293B] text-white hover:bg-primary rounded-xl py-6 font-bold shadow-lg shadow-gray-200">
              Apply Filters
            </Button>
            <Button variant="ghost" className="w-full text-[#6C717B] hover:text-[#1E293B]">
              Reset Filters
            </Button>
          </Card>
        </aside>

        {/* Main Content */}
        <div className="flex-1 flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1">
                 <div className="bg-primary/10 p-2 rounded-lg">
                    <TypeIcon className="h-5 w-5 text-primary" />
                 </div>
                 <h1 className="text-2xl font-bold text-[#1E293B]">{getTypeLabel(type)} in <span className="text-primary">Cairo</span></h1>
              </div>
              <p className="text-[#6C717B] text-sm ml-11">{filteredProviders.length} results found</p>
            </div>
            
            <div className="flex items-center gap-3 w-full sm:w-auto">
              <Button variant="outline" className="flex-1 sm:flex-none lg:hidden rounded-xl h-11" onClick={() => setFiltersOpen(!filtersOpen)}>
                <Filter className="mr-2 h-4 w-4" /> Filters
              </Button>
              <div className="hidden sm:flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-border">
                <span className="text-sm text-[#6C717B] whitespace-nowrap">Sort by:</span>
                <select className="bg-transparent text-sm font-bold text-[#1E293B] outline-none cursor-pointer">
                  <option>Recommended</option>
                  <option>Top Rated</option>
                  <option>Price: Low to High</option>
                </select>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProviders.length > 0 ? filteredProviders.map((provider) => (
              <Card key={provider.id} className="border-0 shadow-soft hover:shadow-soft-lg transition-all duration-500 rounded-3xl overflow-visible bg-white group h-full flex flex-col pt-12 relative mt-12">
                <CardContent className="p-0 flex-1 flex flex-col">
                   {/* Floating Avatar & Rating */}
                   <div className="absolute -top-12 left-1/2 -translate-x-1/2 flex flex-col items-center z-10 w-full">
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
                       
                       <div className="flex items-center justify-center gap-1 text-xs text-[#6C717B] mt-2 font-medium">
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
                     <div className="flex items-center justify-between pt-2 mt-auto border-t border-gray-50">
                       <div className="text-left">
                         <p className="text-[9px] text-[#6C717B] uppercase tracking-wider font-bold">
                             {provider.type === "DOCTOR" ? "Consultation starts from" : "Start from"}
                         </p>
                         <p className="font-bold text-sm text-[#1E293B]">
                             {provider.consultFee ? formatCurrency(provider.consultFee) : "N/A"}
                         </p>
                       </div>
                       <Link to={`/provider/${provider.id}`}>
                         <Button size="sm" className="rounded-full px-6 h-9 bg-primary hover:bg-primary-700 text-white shadow-md group-hover:shadow-primary/30 transition-all duration-300 text-xs font-bold">
                           View Profile
                         </Button>
                       </Link>
                     </div>
                   </div>
                </CardContent>
              </Card>
            )) : (
                <div className="col-span-full text-center py-20 bg-white rounded-[32px] shadow-soft">
                    <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Search className="h-8 w-8 text-gray-400" />
                    </div>
                    <h3 className="text-xl font-bold text-[#1E293B]">No results found</h3>
                    <p className="text-[#6C717B] mt-2">Try adjusting your filters or search criteria.</p>
                </div>
            )}
          </div>

          {/* Pagination Placeholder */}
          <div className="flex justify-center pt-8 mt-auto">
             <div className="flex gap-2">
                {[1, 2, 3, '...', 12].map((page, i) => (
                   <button 
                    key={i}
                    className={cn(
                      "w-12 h-12 rounded-xl flex items-center justify-center font-bold transition-all",
                      page === 1 
                        ? "bg-primary text-white shadow-lg shadow-primary/20" 
                        : "bg-white text-[#6C717B] hover:bg-primary/5 hover:text-primary"
                    )}
                   >
                     {page}
                   </button>
                ))}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
}
