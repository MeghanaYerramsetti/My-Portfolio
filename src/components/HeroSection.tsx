import { useState, useEffect } from "react";
import { Code, Download, MessageCircle } from "lucide-react";
import { Button } from "./ui/button";

const aiTaglines = [
  "Turning algorithms into art, one line at a time ✨",
  "Building the future with AI & creativity 🚀", 
  "Where machine learning meets human imagination 🧠",
  "Crafting intelligent solutions for tomorrow 🌟",
  "Bridging code and consciousness 💫"
];

export default function HeroSection() {
  const [currentTagline, setCurrentTagline] = useState(0);
  const [isTyping, setIsTyping] = useState(true);

  useEffect(() => {
    const interval = setInterval(() => {
      setIsTyping(false);
      setTimeout(() => {
        setCurrentTagline((prev) => (prev + 1) % aiTaglines.length);
        setIsTyping(true);
      }, 500);
    }, 4000);

    return () => clearInterval(interval);
  }, []);

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const handleDownloadResume = () => {
    const link = document.createElement('a');
    link.href = '/Meghana_Resume.pdf';
    link.download = 'Meghana_Yerramsetti_Resume.pdf';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden pt-0">
      {/* Background Gradient */}
      <div className="absolute inset-0 hero-gradient opacity-90"></div>
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 w-64 h-64 bg-portfolio-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-portfolio-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-6 py-32 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <div className="text-white space-y-8">
            <div className="space-y-6">
              <h1 className="text-5xl lg:text-7xl font-black text-white leading-tight pb-2" style={{ textShadow: '0 0 20px rgba(255, 255, 255, 0.3)' }}>
                Meghana Yerramsetti
              </h1>
              <p className="text-xl lg:text-2xl font-semibold text-white/90">
                AI & ML Student | Python Developer
              </p>
              
              {/* AI Tagline Generator */}
              <div className="py-4">
                <div className="flex items-center space-x-2 mb-3">
                  <div className="w-3 h-3 bg-portfolio-secondary rounded-full animate-ai-pulse"></div>
                  <span className="text-sm font-medium text-white/80">AI Tagline Generator</span>
                </div>
                <p className={`text-lg font-medium transition-all duration-500 text-white/90 ${isTyping ? 'opacity-100' : 'opacity-50'}`}>
                  {aiTaglines[currentTagline]}
                </p>
              </div>

              <p className="text-xl text-white/80 leading-relaxed">
                Passionate about turning complex problems into simple, beautiful solutions through code and innovation.
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <Button 
                onClick={() => scrollToSection("#projects")}
                className="btn-hero-primary group"
                size="lg"
              >
                View My Work
                <Code className="ml-2 w-5 h-5 group-hover:rotate-12 transition-transform" />
              </Button>
              <Button 
                onClick={handleDownloadResume}
                className="btn-hero-secondary group"
                size="lg"
              >
                <Download className="mr-2 w-5 h-5 group-hover:scale-110 transition-transform" />
                Download Resume
              </Button>
            </div>

          </div>

          {/* Visual Element */}
          <div className="flex justify-center items-center">
            <div className="relative">
              <div className="w-64 h-64 lg:w-80 lg:h-80 rounded-full bg-white/10 backdrop-blur-sm flex items-center justify-center animate-float">
                <Code className="w-32 h-32 text-white/90" strokeWidth={1} />
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-16 h-16 bg-portfolio-secondary rounded-full flex items-center justify-center animate-ai-pulse">
                <span className="text-white font-bold text-sm">AI</span>
              </div>
              <div className="absolute -bottom-4 -left-4 w-20 h-20 bg-portfolio-accent rounded-full flex items-center justify-center animate-float" style={{ animationDelay: "1s" }}>
                <span className="text-white font-bold text-sm">ML</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}