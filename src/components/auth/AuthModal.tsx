import React, { useState } from 'react';
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { useToast } from "@/hooks/use-toast";
import { Shield, Mail, User, Lock, CheckCircle } from "lucide-react";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: (userData: { username: string; email: string }) => void;
}

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose, onSuccess }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [activeTab, setActiveTab] = useState("signin");
  const { toast } = useToast();

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>, isSignUp: boolean) => {
    e.preventDefault();
    setIsLoading(true);

    const formData = new FormData(e.currentTarget);
    const username = formData.get('username') as string;
    const email = formData.get('email') as string;
    const password = formData.get('password') as string;

    // Simulate authentication
    await new Promise(resolve => setTimeout(resolve, 1500));

    setIsLoading(false);
    
    toast({
      title: isSignUp ? "Account Created!" : "Welcome Back!",
      description: isSignUp ? "Your account has been created successfully." : "You have been logged in successfully.",
    });

    onSuccess({ username: username || email.split('@')[0], email });
    onClose();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="sm:max-w-lg bg-white/95 backdrop-blur-sm border border-theme-silver/50 shadow-elegant-xl">
        <DialogHeader className="space-y-4 pb-6">
          {/* Logo Section */}
          <div className="flex items-center justify-center gap-3 mb-2">
            <div className="flex gap-1">
              <div className="w-3 h-6 bg-theme-charcoal rounded-sm shadow-elegant"></div>
              <div className="w-3 h-6 bg-white border-2 border-theme-charcoal rounded-sm shadow-elegant"></div>
              <div className="w-3 h-6 bg-theme-charcoal rounded-sm shadow-elegant"></div>
            </div>
            <span className="text-xl font-bold text-theme-graphite">ImpoStat</span>
          </div>
          
          <DialogTitle className="text-center text-2xl font-bold text-theme-graphite">
            Welcome to ImpoStat
          </DialogTitle>
          
          <DialogDescription className="text-center text-theme-slate leading-relaxed">
            Join Nigeria's premier import intelligence platform. 
            <br />Your insights drive our AI-powered analytics.
          </DialogDescription>

          {/* Security Badge */}
          <div className="flex items-center justify-center gap-2 bg-theme-pearl/50 rounded-lg px-4 py-2 border border-theme-silver/30">
            <Shield className="h-4 w-4 text-theme-charcoal" />
            <span className="text-xs text-theme-ash font-medium">
              Enterprise-grade security & privacy
            </span>
          </div>
        </DialogHeader>

        <Tabs defaultValue="signin" value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 bg-theme-pearl/50 border border-theme-silver/30 p-1 rounded-lg">
            <TabsTrigger 
              value="signin"
              className="data-[state=active]:bg-white data-[state=active]:text-theme-graphite data-[state=active]:shadow-elegant text-theme-ash font-medium transition-all duration-300"
            >
              Sign In
            </TabsTrigger>
            <TabsTrigger 
              value="signup"
              className="data-[state=active]:bg-white data-[state=active]:text-theme-graphite data-[state=active]:shadow-elegant text-theme-ash font-medium transition-all duration-300"
            >
              Sign Up
            </TabsTrigger>
          </TabsList>

          <TabsContent value="signin" className="space-y-6 animate-fade-in">
            <form onSubmit={(e) => handleSubmit(e, false)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signin-email" className="text-theme-graphite font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </Label>
                <Input
                  id="signin-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="border-theme-silver/50 focus:border-theme-charcoal focus:ring-theme-charcoal/20 bg-white/80 placeholder:text-theme-ash transition-all duration-300"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signin-password" className="text-theme-graphite font-medium flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Password
                </Label>
                <Input
                  id="signin-password"
                  name="password"
                  type="password"
                  placeholder="Enter your password"
                  required
                  className="border-theme-silver/50 focus:border-theme-charcoal focus:ring-theme-charcoal/20 bg-white/80 placeholder:text-theme-ash transition-all duration-300"
                />
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="text-theme-ash">
                  New to ImpoStat? 
                  <button 
                    type="button"
                    onClick={() => setActiveTab("signup")}
                    className="text-theme-charcoal hover:text-theme-graphite font-medium ml-1 transition-colors"
                  >
                    Create account
                  </button>
                </div>
                <button 
                  type="button"
                  className="text-theme-charcoal hover:text-theme-graphite font-medium transition-colors"
                >
                  Forgot password?
                </button>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-theme-charcoal hover:bg-theme-graphite text-white shadow-elegant-lg transition-all duration-300 hover:scale-[1.02] py-6 text-base font-medium" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>
                    Signing In...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="h-4 w-4" />
                    Sign In to Continue
                  </div>
                )}
              </Button>
            </form>
          </TabsContent>

          <TabsContent value="signup" className="space-y-6 animate-fade-in">
            <form onSubmit={(e) => handleSubmit(e, true)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-username" className="text-theme-graphite font-medium flex items-center gap-2">
                  <User className="h-4 w-4" />
                  Username
                </Label>
                <Input
                  id="signup-username"
                  name="username"
                  type="text"
                  placeholder="Choose a username"
                  required
                  className="border-theme-silver/50 focus:border-theme-charcoal focus:ring-theme-charcoal/20 bg-white/80 placeholder:text-theme-ash transition-all duration-300"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-email" className="text-theme-graphite font-medium flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email Address
                </Label>
                <Input
                  id="signup-email"
                  name="email"
                  type="email"
                  placeholder="your@email.com"
                  required
                  className="border-theme-silver/50 focus:border-theme-charcoal focus:ring-theme-charcoal/20 bg-white/80 placeholder:text-theme-ash transition-all duration-300"
                />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="signup-password" className="text-theme-graphite font-medium flex items-center gap-2">
                  <Lock className="h-4 w-4" />
                  Password
                </Label>
                <Input
                  id="signup-password"
                  name="password"
                  type="password"
                  placeholder="Create a strong password"
                  required
                  minLength={6}
                  className="border-theme-silver/50 focus:border-theme-charcoal focus:ring-theme-charcoal/20 bg-white/80 placeholder:text-theme-ash transition-all duration-300"
                />
                <p className="text-xs text-theme-ash">
                  Password must be at least 6 characters long
                </p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="text-theme-ash">
                  Already have an account? 
                  <button 
                    type="button"
                    onClick={() => setActiveTab("signin")}
                    className="text-theme-charcoal hover:text-theme-graphite font-medium ml-1 transition-colors"
                  >
                    Sign in
                  </button>
                </div>
              </div>

              {/* Terms & Privacy */}
              <div className="bg-theme-pearl/30 rounded-lg p-4 border border-theme-silver/20">
                <p className="text-xs text-theme-ash leading-relaxed">
                  By creating an account, you agree to our{' '}
                  <a href="#" className="text-theme-charcoal hover:text-theme-graphite font-medium transition-colors">
                    Terms of Service
                  </a>{' '}
                  and{' '}
                  <a href="#" className="text-theme-charcoal hover:text-theme-graphite font-medium transition-colors">
                    Privacy Policy
                  </a>. Your data is encrypted and secure.
                </p>
              </div>

              <Button 
                type="submit" 
                className="w-full bg-theme-charcoal hover:bg-theme-graphite text-white shadow-elegant-lg transition-all duration-300 hover:scale-[1.02] py-6 text-base font-medium" 
                disabled={isLoading}
              >
                {isLoading ? (
                  <div className="flex items-center gap-2">
                    <div className="animate-spin rounded-full h-4 w-4 border-2 border-white/20 border-t-white"></div>
                    Creating Account...
                  </div>
                ) : (
                  <div className="flex items-center gap-2">
                    <User className="h-4 w-4" />
                    Create Account & Continue
                  </div>
                )}
              </Button>
            </form>
          </TabsContent>
        </Tabs>

        {/* Trust Indicators */}
        <div className="flex items-center justify-center gap-6 pt-4 border-t border-theme-silver/30 text-xs text-theme-ash">
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>SSL Secured</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>GDPR Compliant</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span>Data Encrypted</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default AuthModal;