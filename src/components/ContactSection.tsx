import { Mail, Linkedin, Github, Code, MessageCircle, Send, MapPin, Calendar, Phone } from "lucide-react";
import { Button } from "./ui/button";
import { useState } from "react";

const contactLinks = [
  {
    label: "Phone",
    value: "+91 7075085666",
    href: "tel:+917075085666",
    icon: Phone,
    color: "from-portfolio-success to-portfolio-primary",
    description: "Call me directly"
  },
  {
    label: "Email",
    value: "ymeghana77@gmail.com",
    href: "mailto:ymeghana77@gmail.com",
    icon: Mail,
    color: "from-portfolio-primary to-portfolio-secondary",
    description: "Drop me a message anytime"
  },
  {
    label: "LinkedIn",
    value: "Connect on LinkedIn",
    href: "https://www.linkedin.com/in/meghana-yerramsetti-b07277259/",
    icon: Linkedin,
    color: "from-portfolio-secondary to-portfolio-accent",
    description: "Professional networking"
  },
  {
    label: "GitHub",
    value: "View my repositories",
    href: "https://github.com/MeghanaYerramsetti",
    icon: Github,
    color: "from-portfolio-accent to-portfolio-primary",
    description: "Explore my code"
  },
];

const codingProfiles = [
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/MeghanaYerramsetti/",
    icon: Code,
    description: "Problem solving skills"
  },
  {
    name: "HackerRank", 
    href: "https://www.hackerrank.com/profile/22A31A4295",
    icon: Code,
    description: "Coding challenges"
  },
];

export default function ContactSection() {
  const [showAIChat, setShowAIChat] = useState(false);

  return (
    <section id="contact" className="py-20 bg-gradient-to-br from-portfolio-dark to-portfolio-primary text-white relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 right-10 w-64 h-64 bg-portfolio-secondary/20 rounded-full blur-3xl animate-float"></div>
        <div className="absolute bottom-10 left-10 w-96 h-96 bg-portfolio-accent/20 rounded-full blur-3xl animate-float" style={{ animationDelay: "2s" }}></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-6 text-white">
            Let's Connect!
          </h2>
          <p className="text-xl text-white/80 max-w-3xl mx-auto">
            I am always open to discussing new opportunities, innovative ideas, or potential collaborations.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Contact Information */}
          <div className="space-y-8">
            <div className="space-y-6">
              {contactLinks.map((contact, index) => {
                const Icon = contact.icon;
                return (
                  <div
                    key={contact.label}
                    className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 hover:bg-white/20 transition-all duration-300 group cursor-pointer border border-white/20"
                    onClick={() => window.open(contact.href, contact.href.startsWith('mailto:') ? '_self' : '_blank')}
                    style={{ animationDelay: `${index * 200}ms` }}
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`w-14 h-14 rounded-2xl bg-gradient-to-r ${contact.color} p-3 group-hover:scale-110 transition-transform`}>
                        <Icon className="w-full h-full text-white" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-bold text-white mb-1">
                          {contact.label}
                        </h3>
                        <p className="text-white/70 text-sm mb-1">
                          {contact.description}
                        </p>
                        <p className="text-white/90 font-medium">
                          {contact.value}
                        </p>
                      </div>
                      <Send className="w-5 h-5 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Additional Info */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
              <h3 className="text-lg font-bold text-white mb-4 flex items-center">
                <MapPin className="w-5 h-5 mr-2" />
                Quick Info
              </h3>
              <div className="space-y-3 text-white/80">
                <div className="flex items-center space-x-3">
                  <Calendar className="w-4 h-4" />
                  <span>Available for internship opportunities</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MapPin className="w-4 h-4" />
                  <span>Based in India (Remote friendly)</span>
                </div>
                <div className="flex items-center space-x-3">
                  <MessageCircle className="w-4 h-4" />
                  <span>Response time: Usually within 24 hours</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column */}
          <div className="space-y-8">
            {/* AI Chat Preview */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 ai-glow">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-bold text-white flex items-center">
                  <MessageCircle className="w-5 h-5 mr-2 animate-ai-pulse" />
                  AI Chat Assistant
                </h3>
                <Button
                  variant="ai-magic"
                  size="sm"
                  onClick={() => setShowAIChat(!showAIChat)}
                  className="text-xs"
                >
                  {showAIChat ? 'Hide' : 'Try It'}
                </Button>
              </div>
              
              {showAIChat ? (
                <div className="space-y-4">
                  <div className="bg-white/20 rounded-xl p-3">
                    <p className="text-sm text-white">👋 Hi! I'm Meghana's AI assistant. Ask me about her projects, skills, or experience!</p>
                  </div>
                  <div className="bg-portfolio-primary/20 rounded-xl p-3 ml-8">
                    <p className="text-sm text-white">What programming languages does Meghana know?</p>
                  </div>
                  <div className="bg-white/20 rounded-xl p-3">
                    <p className="text-sm text-white">🐍 Meghana is proficient in Python, Java, C, SQL, HTML5, and CSS3. She specializes in AI/ML development with Python!</p>
                  </div>
                  <div className="text-center">
                    <span className="text-xs text-white/60">*Demo version - Full AI chat coming soon!</span>
                  </div>
                </div>
              ) : (
                <p className="text-white/80 text-sm">
                  Interactive AI assistant to help you learn more about my background, projects, and expertise. Try the demo above!
                </p>
              )}
            </div>

            {/* Coding Profiles */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6 flex items-center">
                <Code className="w-6 h-6 mr-3" />
                Coding Profiles
              </h3>
              <div className="space-y-4">
                {codingProfiles.map((profile, index) => {
                  const Icon = profile.icon;
                  return (
                    <div
                      key={profile.name}
                      className="bg-white/10 backdrop-blur-sm rounded-xl p-4 hover:bg-white/20 transition-all duration-300 group cursor-pointer border border-white/20"
                      onClick={() => window.open(profile.href, '_blank')}
                    >
                      <div className="flex items-center space-x-4">
                        <div className="w-10 h-10 rounded-xl bg-gradient-to-r from-portfolio-secondary to-portfolio-accent p-2 group-hover:scale-110 transition-transform">
                          <Icon className="w-full h-full text-white" />
                        </div>
                        <div className="flex-1">
                          <h4 className="font-semibold text-white">{profile.name}</h4>
                          <p className="text-sm text-white/70">{profile.description}</p>
                        </div>
                        <Send className="w-4 h-4 text-white/50 group-hover:text-white group-hover:translate-x-1 transition-all" />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Call to Action */}
            <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20 text-center">
              <h3 className="text-lg font-bold text-white mb-3">
                Ready to collaborate?
              </h3>
              <p className="text-white/80 text-sm mb-4">
                Let's discuss how we can work together on exciting AI and ML projects!
              </p>
              <Button
                variant="ai-magic"
                onClick={() => window.open('mailto:ymeghana77@gmail.com', '_self')}
                className="group"
              >
                <Mail className="w-4 h-4 mr-2 group-hover:scale-110 transition-transform" />
                Send Message
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}