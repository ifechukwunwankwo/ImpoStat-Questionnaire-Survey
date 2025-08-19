import React, { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { BarChart3, Globe, Users, Shield, Clock, Award } from "lucide-react";
import AuthModal from "@/components/auth/AuthModal";
import heroImage from "@/assets/impostat-hero.jpg";

interface LandingPageProps {
  onStartSurvey: (userData: { username: string; email: string }) => void;
}

const LandingPage: React.FC<LandingPageProps> = ({ onStartSurvey }) => {
  const [showAuthModal, setShowAuthModal] = useState(false);

  const features = [
    {
      icon: <BarChart3 className="h-6 w-6" />,
      title: "AI-Powered Analytics",
      description: "Advanced machine learning algorithms analyze import patterns and market trends."
    },
    {
      icon: <Globe className="h-6 w-6" />,
      title: "Nigerian Market Focus",
      description: "Specifically designed for the Nigerian import ecosystem and trade regulations."
    },
    {
      icon: <Users className="h-6 w-6" />,
      title: "Community Insights",
      description: "Collective intelligence from thousands of Nigerian importers and traders."
    },
    {
      icon: <Shield className="h-6 w-6" />,
      title: "Secure & Private",
      description: "Your business data is encrypted and protected with enterprise-grade security."
    },
    {
      icon: <Clock className="h-6 w-6" />,
      title: "Real-Time Updates",
      description: "Stay informed with live market updates and regulatory changes."
    },
    {
      icon: <Award className="h-6 w-6" />,
      title: "Expert Insights",
      description: "Access to industry experts and trade professionals across Nigeria."
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-elegant">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex gap-1">
              <div className="w-3 h-6 bg-theme-charcoal rounded-sm shadow-elegant"></div>
              <div className="w-3 h-6 bg-white border-2 border-theme-charcoal rounded-sm shadow-elegant"></div>
              <div className="w-3 h-6 bg-theme-charcoal rounded-sm shadow-elegant"></div>
            </div>
            <h1 className="text-2xl font-bold text-theme-graphite">ImpoStat</h1>
          </div>
          <Badge variant="secondary" className="hidden sm:flex bg-theme-pearl text-theme-charcoal border border-theme-silver hover:bg-theme-cloud transition-colors">
            🇳🇬 Made for Nigerian Importers
          </Badge>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-12">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8 animate-fade-in">
            <div className="space-y-4">
              <Badge className="bg-theme-charcoal text-white border-0 shadow-elegant hover:bg-theme-graphite transition-colors">
                Nigeria's First Import Intelligence Platform
              </Badge>
              <h1 className="text-5xl lg:text-6xl font-bold leading-tight text-theme-graphite">
                Transform Your <span className="text-theme-slate bg-gradient-to-r from-theme-slate to-theme-ash bg-clip-text text-transparent">Import Business</span> with AI
              </h1>
              <p className="text-xl text-theme-slate leading-relaxed">
                Join thousands of Nigerian importers in building the most comprehensive 
                import intelligence platform. Your insights today will power smarter 
                trade decisions tomorrow.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                variant="default" 
                size="lg"
                onClick={() => setShowAuthModal(true)}
                className="text-lg px-8 py-6 bg-theme-charcoal hover:bg-theme-graphite text-white shadow-elegant-lg transition-all duration-300 hover:scale-105 hover:shadow-elegant-xl"
              >
                Start Survey (15 min)
              </Button>
              <Button 
                variant="outline" 
                size="lg" 
                className="text-lg px-8 py-6 border-2 border-theme-charcoal text-theme-charcoal hover:bg-theme-charcoal hover:text-white shadow-elegant transition-all duration-300 hover:scale-105"
              >
                Learn More
              </Button>
            </div>

            <div className="flex items-center gap-8 text-sm text-theme-ash">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-theme-slate rounded-full animate-pulse"></div>
                <span>15-20 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-theme-slate rounded-full animate-pulse"></div>
                <span>Completely anonymous</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-theme-slate rounded-full animate-pulse"></div>
                <span>Secure & encrypted</span>
              </div>
            </div>
          </div>

          <div className="relative animate-slide-up">
            <div className="absolute inset-0 bg-gradient-charcoal rounded-2xl transform rotate-3 opacity-20"></div>
            <img 
              src={heroImage} 
              alt="ImpoStat Import Intelligence Platform"
              className="relative w-full h-auto rounded-2xl shadow-elegant-xl hover:shadow-elegant-xl hover:scale-105 transition-all duration-500"
            />
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-16 bg-theme-cloud/50">
        <div className="text-center space-y-4 mb-12 animate-fade-in">
          <h2 className="text-3xl lg:text-4xl font-bold text-theme-graphite">
            Why Nigerian Importers Trust ImpoStat
          </h2>
          <p className="text-lg text-theme-slate max-w-2xl mx-auto">
            We're building more than just a platform – we're creating the future 
            of intelligent trade decisions for Nigeria.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              className="text-center group hover:scale-105 transition-all duration-300 bg-white/80 backdrop-blur-sm border border-theme-silver/50 shadow-elegant hover:shadow-elegant-lg animate-slide-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardHeader>
                <div className="mx-auto w-12 h-12 bg-theme-charcoal rounded-full flex items-center justify-center text-white mb-4 group-hover:scale-110 transition-transform shadow-elegant group-hover:shadow-elegant-lg">
                  {feature.icon}
                </div>
                <CardTitle className="text-xl text-theme-graphite">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-center leading-relaxed text-theme-slate">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 py-16">
        <Card className="bg-theme-charcoal text-white border-0 shadow-elegant-xl relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-charcoal opacity-90"></div>
          <CardContent className="relative text-center py-12">
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">
              Ready to Share Your Import Insights?
            </h2>
            <p className="text-xl mb-8 text-white/90 max-w-2xl mx-auto">
              Your experience matters. Help us build a platform that truly serves 
              the Nigerian import community.
            </p>
            <Button 
              variant="secondary" 
              size="lg"
              onClick={() => setShowAuthModal(true)}
              className="text-lg px-8 py-6 bg-white text-theme-charcoal hover:bg-theme-pearl shadow-elegant-lg transition-all duration-300 hover:scale-105"
            >
              Begin Survey Now
            </Button>
          </CardContent>
        </Card>
      </section>


      {/* Footer */}
      <footer className="container mx-auto px-4 py-8 border-t border-theme-silver/50 bg-theme-pearl/50">
        <div className="text-center text-theme-ash">
          <p>&copy; 2024 ImpoStat. Building Nigeria's Import Intelligence Future.</p>
          <div className="flex justify-center gap-6 mt-4 text-sm">
            <a href="#" className="hover:text-theme-charcoal transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-theme-charcoal transition-colors">Terms of Service</a>
            <a href="#" className="hover:text-theme-charcoal transition-colors">Contact Us</a>
          </div>
        </div>
      </footer>

      <AuthModal 
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        onSuccess={onStartSurvey}
      />
    </div>
  );
};

export default LandingPage;