import { Routes, Route } from "react-router-dom";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Home } from "@/pages/Home";
import { SearchPage } from "@/pages/Search";
import { ProviderProfile } from "@/pages/ProviderProfile";
import { Login, Register } from "@/pages/Auth";

const NotFound = () => <div className="container py-20 text-center">404 - Page Not Found</div>;

function App() {
  return (
    <div className="flex min-h-screen flex-col font-sans antialiased bg-background">
      {/* Background Gradient Wrapper - Soft Light Background */}
      <div className="fixed inset-0 bg-secondary -z-10" />
      
      <Routes>
        {/* Routes with Navbar & Footer */}
        <Route path="/" element={<><Navbar /><main className="flex-1 relative"><Home /></main><Footer /></>} />
        <Route path="/search" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/doctors" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/hospitals" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/labs" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/pharmacies" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/imaging" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/optical" element={<><Navbar /><main className="flex-1 relative"><SearchPage /></main><Footer /></>} />
        <Route path="/provider/:id" element={<><Navbar /><main className="flex-1 relative"><ProviderProfile /></main><Footer /></>} />
        
        {/* Auth Routes (No Navbar/Footer) */}
        <Route path="/auth/login" element={<Login />} />
        <Route path="/auth/register" element={<Register />} />
        
        {/* Add other routes as needed */}
        <Route path="*" element={<><Navbar /><main className="flex-1 relative"><NotFound /></main><Footer /></>} />
      </Routes>
    </div>
  );
}

export default App;
