import { Linkedin, Github, Code, Trophy, ExternalLink } from "lucide-react";

const socialProfiles = [
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/meghana-yerramsetti-b07277259/",
    icon: Linkedin,
    color: "from-blue-500 to-blue-600",
    description: "Professional networking"
  },
  {
    name: "GitHub",
    href: "https://github.com/MeghanaYerramsetti",
    icon: Github,
    color: "from-gray-700 to-gray-800",
    description: "Code repositories"
  },
  {
    name: "LeetCode",
    href: "https://leetcode.com/u/MeghanaYerramsetti/",
    icon: Code,
    color: "from-orange-500 to-orange-600",
    description: "Problem solving"
  },
  {
    name: "HackerRank",
    href: "https://www.hackerrank.com/profile/22A31A4295",
    icon: Trophy,
    color: "from-green-500 to-green-600",
    description: "Coding challenges"
  },
];

export default function SocialProfilesSection() {
  return (
    <section id="social-profiles" className="py-20 bg-gradient-to-br from-white to-portfolio-light/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-6 text-gradient-primary">
            Social Profiles
          </h2>
          <p className="text-xl text-portfolio-gray max-w-3xl mx-auto">
            Connect with me on various platforms and explore my coding journey
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-5xl mx-auto">
          {socialProfiles.map((profile, index) => {
            const Icon = profile.icon;
            return (
              <div
                key={profile.name}
                className="group cursor-pointer"
                onClick={() => window.open(profile.href, '_blank')}
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <div className="card-elegant hover:scale-105 transition-all duration-300 text-center h-full">
                  <div className={`w-20 h-20 mx-auto mb-6 rounded-2xl bg-gradient-to-r ${profile.color} p-5 group-hover:scale-110 transition-transform shadow-lg`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-portfolio-dark mb-2 group-hover:text-portfolio-primary transition-colors">
                    {profile.name}
                  </h3>
                  <p className="text-portfolio-gray text-sm mb-4">
                    {profile.description}
                  </p>
                  <div className="flex items-center justify-center space-x-2 text-portfolio-primary group-hover:text-portfolio-secondary transition-colors">
                    <span className="text-sm font-semibold">Visit Profile</span>
                    <ExternalLink className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}