import { Link } from "react-router-dom";
import { Stethoscope } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-white border-t border-border py-16">
      <div className="container grid grid-cols-1 md:grid-cols-4 gap-12">
        <div className="space-y-6">
          <Link to="/" className="flex items-center gap-2 group">
            <div className="w-10 h-10 bg-primary/10 rounded-xl flex items-center justify-center group-hover:bg-primary/20 transition-colors">
               <Stethoscope className="h-6 w-6 text-primary" />
            </div>
            <div className="flex flex-col">
                <span className="text-2xl font-bold tracking-tight text-[#1E293B] leading-none">
                Yudawi
                </span>
                <span className="text-xs text-[#6C717B]">
                National Health Directory
                </span>
            </div>
          </Link>
          <p className="text-sm text-[#6C717B] max-w-xs leading-relaxed">
            Egypt's most complete, free-to-browse national health directory.
            Verified doctors, hospitals, labs, pharmacies, imaging centers & optical shops.
          </p>
        </div>
        
        <div>
          <h4 className="font-bold mb-6 text-lg text-[#1E293B]">Services</h4>
          <ul className="space-y-4 text-sm text-[#6C717B]">
            <li><Link to="/doctors" className="hover:text-primary transition-colors">Doctors</Link></li>
            <li><Link to="/hospitals" className="hover:text-primary transition-colors">Hospitals</Link></li>
            <li><Link to="/labs" className="hover:text-primary transition-colors">Laboratories</Link></li>
            <li><Link to="/pharmacies" className="hover:text-primary transition-colors">Pharmacies</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-[#1E293B]">Company</h4>
          <ul className="space-y-4 text-sm text-[#6C717B]">
            <li><Link to="/about" className="hover:text-primary transition-colors">About Us</Link></li>
            <li><Link to="/contact" className="hover:text-primary transition-colors">Contact</Link></li>
            <li><Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
            <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
          </ul>
        </div>

        <div>
          <h4 className="font-bold mb-6 text-lg text-[#1E293B]">For Providers</h4>
          <ul className="space-y-4 text-sm text-[#6C717B]">
            <li><Link to="/provider/join" className="hover:text-primary transition-colors">Join as Provider</Link></li>
            <li><Link to="/provider/login" className="hover:text-primary transition-colors">Provider Login</Link></li>
            <li><Link to="/verification" className="hover:text-primary transition-colors">Verification</Link></li>
          </ul>
        </div>
      </div>
      
      <div className="container mt-16 pt-8 border-t border-gray-100 text-center text-sm text-[#6C717B]">
        <p>&copy; {new Date().getFullYear()} Yudawi. All rights reserved.</p>
      </div>
    </footer>
  );
}
