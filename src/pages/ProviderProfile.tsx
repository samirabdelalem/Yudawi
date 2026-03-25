import { useState } from "react";
import { useParams } from "react-router-dom";
import { MapPin, Star, Calendar, Clock, Phone, Award, Globe, CheckCircle2, Building2, Stethoscope, Truck, Bed, Pill, FlaskConical, Scan, Glasses, ImageIcon, ChevronLeft, ChevronRight, Navigation, MessageCircle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { featuredProviders } from "@/data/mock";
import { formatCurrency, cn } from "@/lib/utils";

export function ProviderProfile() {
  const { id } = useParams();
  const provider = featuredProviders.find(p => p.id === id);
  const [activeTab, setActiveTab] = useState("about");

  if (!provider) return <div className="container py-20 text-center text-xl font-bold text-gray-500">Provider not found</div>;

  // Helper to determine the type label and icon
  const getTypeInfo = (type: string) => {
    switch (type) {
      case "DOCTOR": return { label: "Doctor", icon: Stethoscope, action: "Book Appointment" };
      case "HOSPITAL": return { label: "Hospital", icon: Building2, action: "Contact Hospital" };
      case "PHARMACY": return { label: "Pharmacy", icon: Pill, action: "Order Medicines" };
      case "LAB": return { label: "Laboratory", icon: FlaskConical, action: "Book Test" };
      case "IMAGING": return { label: "Imaging Center", icon: Scan, action: "Book Scan" };
      case "OPTICAL": return { label: "Optical Shop", icon: Glasses, action: "Shop Eyewear" };
      default: return { label: "Provider", icon: Building2, action: "Contact" };
    }
  };

  const typeInfo = getTypeInfo(provider.type);
  const TypeIcon = typeInfo.icon;
  
  // Logic to get the correct image based on gender for doctors
  const getProviderImage = () => {
    if (provider.type === "DOCTOR" && provider.gender) {
        if (provider.gender === "male") {
            return "https://api.dicebear.com/7.x/avataaars/svg?seed=Ahmed"; // Male avatar
        } else if (provider.gender === "female") {
            return "https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah"; // Female avatar
        }
    }
    return provider.images?.[0] || "";
  };

  // Mock Gallery Images
  const galleryImages = [
    "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1504813184591-01572f98c85f?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&q=80&w=800",
    "https://images.unsplash.com/photo-1538108149393-fbbd8189718c?auto=format&fit=crop&q=80&w=800"
  ];

  return (
    <div className="bg-background min-h-screen pb-20 font-['Tajawal']">
      {/* Header Profile Section */}
      <div className="bg-white border-b border-border">
        <div className="container py-10">
           <div className="flex flex-col md:flex-row gap-8 items-start">
             {/* Profile Image */}
             <div className="relative">
                <div className="w-32 h-32 md:w-40 md:h-40 rounded-full overflow-hidden bg-secondary border-4 border-white shadow-xl shrink-0">
                    <img src={getProviderImage()} alt={provider.name} className="w-full h-full object-cover" />
                </div>
             </div>
             
             <div className="flex-1 space-y-4 w-full">
               <div className="flex flex-col lg:flex-row lg:items-start gap-4 justify-between">
                 <div className="space-y-1">
                   <div className="flex items-center gap-2 text-primary font-bold text-sm uppercase tracking-wider mb-1">
                      <TypeIcon className="h-4 w-4" />
                      {typeInfo.label}
                   </div>
                   <h1 className="text-3xl md:text-4xl font-bold text-[#1E293B] flex items-center gap-2">
                     {provider.isVerified && <CheckCircle2 className="h-6 w-6 text-blue-500 fill-blue-50" />}
                     {provider.name}
                   </h1>
                   <p className="text-xl text-gray-500 font-medium">
                     {provider.specialty || provider.specialties?.[0] || typeInfo.label}
                   </p>
                   <div className="flex items-center gap-2 text-[#6C717B] pt-1">
                      <MapPin className="h-4 w-4" />
                      <span>{provider.address}, {provider.city}, {provider.governorate}</span>
                   </div>
                 </div>
                 
                 <div className="flex flex-col sm:flex-row gap-3 mt-2 lg:mt-0">
                   <Button variant="outline" size="lg" className="rounded-xl border-2 hover:bg-secondary/50">
                     <Star className="h-4 w-4 mr-2" /> Save
                   </Button>
                   <Button size="lg" className="rounded-xl bg-primary hover:bg-primary-700 text-white shadow-lg shadow-primary/25 font-bold px-8">
                     {typeInfo.action}
                   </Button>
                 </div>
               </div>
               
               {/* Stats Row */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4">
                <div className="bg-secondary/30 rounded-xl p-3 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center text-accent">
                      <Star className="h-5 w-5 fill-current" />
                   </div>
                   <div>
                      <div className="font-bold text-[#1E293B]">{provider.rating}</div>
                      <div className="text-xs text-[#6C717B]">{provider.reviewCount} Reviews</div>
                   </div>
                 </div>

                 {/* Dynamic Stat 1 */}
                 <div className="bg-secondary/30 rounded-xl p-3 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center text-primary">
                      {provider.type === "DOCTOR" ? <Award className="h-5 w-5" /> : 
                       provider.type === "HOSPITAL" ? <Bed className="h-5 w-5" /> :
                       provider.type === "PHARMACY" ? <Truck className="h-5 w-5" /> :
                       <CheckCircle2 className="h-5 w-5" />}
                   </div>
                   <div>
                      <div className="font-bold text-[#1E293B]">
                        {provider.type === "DOCTOR" ? `${provider.experience} Years` :
                         provider.type === "HOSPITAL" ? `${provider.beds || "N/A"} Beds` :
                         provider.type === "PHARMACY" ? "Delivery" :
                         "Verified"}
                      </div>
                      <div className="text-xs text-[#6C717B]">
                        {provider.type === "DOCTOR" ? "Experience" :
                         provider.type === "HOSPITAL" ? "Capacity" :
                         provider.type === "PHARMACY" ? "Available" :
                         "Status"}
                      </div>
                   </div>
                 </div>

                 {/* Dynamic Stat 2 */}
                 <div className="bg-secondary/30 rounded-xl p-3 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center text-green-600">
                      <Clock className="h-5 w-5" />
                   </div>
                   <div>
                      <div className="font-bold text-[#1E293B]">
                        {provider.waitTimeMin ? `${provider.waitTimeMin} Mins` : "Open Now"}
                      </div>
                      <div className="text-xs text-[#6C717B]">
                         {provider.waitTimeMin ? "Avg. Wait Time" : "Status"}
                      </div>
                   </div>
                 </div>

                 <div className="bg-secondary/30 rounded-xl p-3 flex items-center gap-3">
                   <div className="w-10 h-10 rounded-full bg-purple-50 flex items-center justify-center text-purple-600">
                      <Globe className="h-5 w-5" />
                   </div>
                   <div>
                      <div className="font-bold text-[#1E293B]">English, Arabic</div>
                      <div className="text-xs text-[#6C717B]">Languages</div>
                   </div>
                 </div>
               </div>
             </div>
           </div>
        </div>
      </div>

      <div className="container grid grid-cols-1 lg:grid-cols-7 gap-8 pt-4 pb-10">
        {/* Main Content Column */}
        <div className="lg:col-span-5 space-y-8">
          
          {/* Tabs Navigation */}
          <div className="flex border-b border-gray-200 overflow-x-auto scrollbar-hide">
            {[
              { id: "about", label: `About ${typeInfo.label}` },
              { id: "services", label: "Services" },
              { id: "gallery", label: "Gallery" },
              { id: "reviews", label: "Reviews" },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={cn(
                  "px-6 py-4 text-sm font-bold border-b-2 transition-all whitespace-nowrap",
                  activeTab === tab.id
                    ? "border-primary text-primary"
                    : "border-transparent text-gray-500 hover:text-gray-900 hover:border-gray-300"
                )}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="min-h-[300px]">
            {activeTab === "about" && (
                <Card className="border-0 shadow-soft rounded-[24px] overflow-hidden animate-in fade-in duration-300">
                    <CardHeader className="border-b border-gray-50 pb-4">
                    <CardTitle className="text-xl font-bold text-[#1E293B]">About {typeInfo.label}</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                    <p className="text-[#6C717B] leading-relaxed text-lg">
                        {provider.description || 
                        (provider.type === "DOCTOR" ? `Dr. ${provider.name} is a highly skilled ${provider.specialty} with over ${provider.experience} years of experience.` :
                        `${provider.name} is a premier ${typeInfo.label.toLowerCase()} located in ${provider.city}, committed to providing excellent service.`)}
                    </p>
                    </CardContent>
                </Card>
            )}

            {activeTab === "services" && (
                <Card className="border-0 shadow-soft rounded-[24px] overflow-hidden animate-in fade-in duration-300">
                    <CardHeader className="border-b border-gray-50 pb-4">
                    <CardTitle className="text-xl font-bold text-[#1E293B]">
                        {provider.type === "DOCTOR" ? "Services & Specializations" : 
                        provider.type === "PHARMACY" ? "Products & Services" :
                        "Departments & Services"}
                    </CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                    <div className="flex flex-wrap gap-3">
                        {(provider.specialties || ["General Consultation", "Follow-up", "Emergency Care"]).map((s) => (
                        <Badge key={s} variant="secondary" className="px-4 py-2 text-sm bg-secondary text-[#1E293B] hover:bg-secondary/80 rounded-lg font-medium">
                            {s}
                        </Badge>
                        ))}
                    </div>
                    </CardContent>
                </Card>
            )}

            {activeTab === "gallery" && (
                <Card className="border-0 shadow-soft rounded-[24px] overflow-hidden animate-in fade-in duration-300">
                    <CardHeader className="border-b border-gray-50 pb-4">
                        <CardTitle className="text-xl font-bold text-[#1E293B]">Gallery</CardTitle>
                    </CardHeader>
                    <CardContent className="pt-6">
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                            {galleryImages.map((img, i) => (
                                <div key={i} className="aspect-square rounded-xl overflow-hidden group cursor-pointer relative">
                                    <img src={img} alt={`Clinic ${i+1}`} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                                    <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                                        <ImageIcon className="text-white h-8 w-8 drop-shadow-lg" />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </CardContent>
                </Card>
            )}

            {activeTab === "reviews" && (
                <Card className="border-0 shadow-soft rounded-[24px] overflow-hidden animate-in fade-in duration-300">
                    <CardHeader className="border-b border-gray-50 pb-4 flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-bold text-[#1E293B]">Patient Reviews</CardTitle>
                    <div className="flex items-center gap-2">
                        <span className="text-2xl font-bold text-[#1E293B]">{provider.rating}</span>
                        <div className="flex text-accent">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-4 w-4 fill-current" />)}
                        </div>
                        <span className="text-sm text-[#6C717B]">({provider.reviewCount})</span>
                    </div>
                    </CardHeader>
                    <CardContent className="space-y-6 pt-6">
                    {[1, 2, 3].map((i) => (
                        <div key={i} className="border-b border-gray-50 last:border-0 pb-6 last:pb-0">
                        <div className="flex justify-between items-start mb-2">
                            <div className="flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center font-bold text-gray-500">
                                U{i}
                            </div>
                            <div>
                                <div className="font-bold text-[#1E293B]">Verified User</div>
                                <div className="text-xs text-[#6C717B]">Visited recently</div>
                            </div>
                            </div>
                            <div className="text-xs text-[#6C717B] bg-secondary px-2 py-1 rounded-md">2 days ago</div>
                        </div>
                        <div className="flex text-accent mb-3 ml-12">
                            {[...Array(5)].map((_, i) => <Star key={i} className="h-3 w-3 fill-current" />)}
                        </div>
                        <p className="text-[#6C717B] ml-12 leading-relaxed">
                            "Excellent service, very professional. The place is clean and organized. Highly recommended!"
                        </p>
                        </div>
                    ))}
                    <Button variant="outline" className="w-full rounded-xl mt-4">View All Reviews</Button>
                    </CardContent>
                </Card>
            )}
          </div>
        </div>

        {/* Booking Column */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-soft rounded-[24px] overflow-hidden sticky top-24">
            <CardHeader className="bg-orange-500 text-white py-4">
              <CardTitle className="text-lg font-bold">Contact & Booking</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4 pt-4">
              {provider.consultFee && (
                  <div className="flex justify-between items-center pb-3 border-b border-gray-100">
                     <span className="text-[#6C717B] font-medium text-sm">Booking starts from</span>
                     <span className="font-bold text-lg text-primary">{formatCurrency(provider.consultFee)}</span>
                  </div>
              )}

              <div className="space-y-4">
                {/* Address */}
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                        <MapPin className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <div className="font-bold text-[#1E293B]">Address</div>
                        <p className="text-sm text-[#6C717B] mt-1">{provider.address}, {provider.city}</p>
                        <Button variant="outline" size="sm" className="w-full mt-2 gap-2 text-primary border-primary/20 hover:bg-primary/5 rounded-lg h-9 font-bold">
                            <Navigation className="h-3.5 w-3.5" /> Get Directions
                        </Button>
                    </div>
                </div>
                
                {/* Working Hours */}
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                        <Clock className="h-5 w-5 text-green-600" />
                    </div>
                    <div>
                        <div className="font-bold text-[#1E293B]">Working Hours</div>
                        <p className="text-sm text-[#6C717B] mt-1">Sat - Thu: 10:00 AM - 10:00 PM</p>
                        <p className="text-sm text-red-500 font-bold mt-1">Closed on Fridays</p>
                    </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-green-50 flex items-center justify-center shrink-0">
                        <MessageCircle className="h-5 w-5 text-green-600" />
                    </div>
                    <div className="flex-1">
                        <div className="font-bold text-[#1E293B]">WhatsApp</div>
                        <p className="text-sm text-[#6C717B] mt-1 font-mono">{provider.phone}</p>
                        <Button 
                            variant="outline"
                            size="sm" 
                            className="w-full mt-2 gap-2 text-green-600 border-green-200 hover:bg-green-50 rounded-lg h-9 font-bold"
                            onClick={() => window.open(`https://wa.me/${provider.phone}`, '_blank')}
                        >
                            <MessageCircle className="h-3.5 w-3.5" /> Chat on WhatsApp
                        </Button>
                    </div>
                </div>

                {/* Phone Call */}
                <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-blue-50 flex items-center justify-center shrink-0">
                        <Phone className="h-5 w-5 text-primary" />
                    </div>
                    <div className="flex-1">
                        <div className="font-bold text-[#1E293B]">Call Center</div>
                        <p className="text-sm text-[#6C717B] mt-1 font-mono">19999</p>
                        <Button variant="outline" size="sm" className="w-full mt-2 gap-2 text-primary border-primary/20 hover:bg-primary/5 rounded-lg h-9 font-bold">
                            <Phone className="h-3.5 w-3.5" /> Call Now
                        </Button>
                    </div>
                </div>
              </div>

              <div className="pt-3 border-t border-gray-100">
                  <Button className="w-full h-10 rounded-xl bg-primary hover:bg-primary-700 text-white font-bold shadow-lg shadow-primary/20 text-base">
                    {typeInfo.action}
                 </Button>
                 <p className="text-center text-xs text-[#6C717B] mt-3 font-medium">
                    {provider.type === "DOCTOR" ? "No booking fees required" : "Fast & Secure Booking"}
                 </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
