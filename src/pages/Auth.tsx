import { useState } from "react";
import { Link } from "react-router-dom";
import { Mail, Lock, User, Stethoscope, ArrowRight, Facebook, Chrome } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { cn } from "@/lib/utils";

export function Login() {
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md border-0 shadow-soft-lg rounded-[32px] overflow-hidden">
        <CardHeader className="space-y-1 text-center pb-8 pt-10">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
               <Stethoscope className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-[#1E293B]">Welcome Back</CardTitle>
          <CardDescription className="text-[#6C717B]">
            Sign in to your Yudawi account to continue
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-8">
          <div className="space-y-2">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="email" 
                placeholder="Email Address" 
                className="pl-12 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="password" 
                placeholder="Password" 
                className="pl-12 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
              />
            </div>
            <div className="flex justify-end">
              <Link to="/forgot-password" className="text-sm text-primary font-bold hover:underline">
                Forgot password?
              </Link>
            </div>
          </div>
          
          <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary-700 text-white font-bold shadow-lg shadow-primary/25 text-lg mt-4">
            Sign In
          </Button>

          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-100" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-muted-foreground font-bold">Or continue with</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <Button variant="outline" className="h-12 rounded-xl border-gray-100 hover:bg-gray-50">
              <Chrome className="mr-2 h-4 w-4" /> Google
            </Button>
            <Button variant="outline" className="h-12 rounded-xl border-gray-100 hover:bg-gray-50">
              <Facebook className="mr-2 h-4 w-4 text-blue-600" /> Facebook
            </Button>
          </div>
        </CardContent>
        <CardFooter className="flex justify-center py-8 bg-secondary/30 mt-6">
          <p className="text-sm text-[#6C717B]">
            Don't have an account?{" "}
            <Link to="/auth/register" className="text-primary font-bold hover:underline">
              Sign up
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}

export function Register() {
  const [role, setRole] = useState<'user' | 'provider'>('user');

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4 py-10">
      <Card className="w-full max-w-lg border-0 shadow-soft-lg rounded-[32px] overflow-hidden">
        <CardHeader className="space-y-1 text-center pb-8 pt-10">
          <div className="flex justify-center mb-4">
            <div className="w-12 h-12 bg-primary/10 rounded-2xl flex items-center justify-center">
               <Stethoscope className="h-6 w-6 text-primary" />
            </div>
          </div>
          <CardTitle className="text-2xl font-bold text-[#1E293B]">Create Account</CardTitle>
          <CardDescription className="text-[#6C717B]">
            Join Yudawi to access healthcare services
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4 px-8">
          
          {/* Role Switcher */}
          <div className="grid grid-cols-2 gap-2 p-1 bg-secondary/50 rounded-xl mb-6">
            <button
              onClick={() => setRole('user')}
              className={cn(
                "py-2.5 text-sm font-bold rounded-lg transition-all",
                role === 'user' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Patient
            </button>
            <button
              onClick={() => setRole('provider')}
              className={cn(
                "py-2.5 text-sm font-bold rounded-lg transition-all",
                role === 'provider' ? "bg-white text-primary shadow-sm" : "text-muted-foreground hover:text-foreground"
              )}
            >
              Doctor / Provider
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
                <div className="relative">
                <User className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input 
                    placeholder="First Name" 
                    className="pl-12 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
                />
                </div>
            </div>
            <div className="space-y-2">
                <div className="relative">
                <Input 
                    placeholder="Last Name" 
                    className="pl-4 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
                />
                </div>
            </div>
          </div>

          <div className="space-y-2">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="email" 
                placeholder="Email Address" 
                className="pl-12 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
              />
            </div>
          </div>
          <div className="space-y-2">
            <div className="relative">
              <Lock className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
              <Input 
                type="password" 
                placeholder="Password" 
                className="pl-12 h-12 rounded-xl bg-secondary/50 border-transparent focus:bg-white focus:border-primary transition-all"
              />
            </div>
          </div>
          
          <Button className="w-full h-12 rounded-xl bg-primary hover:bg-primary-700 text-white font-bold shadow-lg shadow-primary/25 text-lg mt-4 group">
            Create Account <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
          </Button>

          <p className="text-xs text-center text-muted-foreground mt-4 px-4">
            By creating an account, you agree to our <a href="#" className="underline">Terms of Service</a> and <a href="#" className="underline">Privacy Policy</a>.
          </p>
        </CardContent>
        <CardFooter className="flex justify-center py-8 bg-secondary/30 mt-6">
          <p className="text-sm text-[#6C717B]">
            Already have an account?{" "}
            <Link to="/auth/login" className="text-primary font-bold hover:underline">
              Sign In
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
