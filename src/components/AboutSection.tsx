import { useEffect, useRef, useState } from "react";
import { GraduationCap, MapPin, Rocket, Zap, Award, Users } from "lucide-react";

const stats = [
  { number: 5, label: "Projects Completed", icon: Zap },
  { number: 10, label: "Certifications", icon: Award },
  { number: 9, label: "Virtual Internships", icon: Users },
];

const highlights = [
  {
    icon: GraduationCap,
    text: "B.Tech CSE(AI & ML) - 8.5 CGPA",
    color: "text-portfolio-primary"
  },
  {
    icon: MapPin,
    text: "Based in India",
    color: "text-portfolio-secondary"
  },
  {
    icon: Rocket,
    text: "Seeking internship opportunities",
    color: "text-portfolio-accent"
  },
];

const funFacts = [
  "Hold multiple certifications from ServiceNow",
  "Completed virtual internships with Google and UiPath",
  "Active on LeetCode and HackerRank",
];

export default function AboutSection() {
  const [animatedStats, setAnimatedStats] = useState(stats.map(() => 0));
  const [hasAnimated, setHasAnimated] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          setHasAnimated(true);
          stats.forEach((stat, index) => {
            let current = 0;
            const increment = stat.number / 50;
            const timer = setInterval(() => {
              current += increment;
              if (current >= stat.number) {
                setAnimatedStats(prev => {
                  const newStats = [...prev];
                  newStats[index] = stat.number;
                  return newStats;
                });
                clearInterval(timer);
              } else {
                setAnimatedStats(prev => {
                  const newStats = [...prev];
                  newStats[index] = Math.floor(current);
                  return newStats;
                });
              }
            }, 30);
          });
        }
      },
      { threshold: 0.5 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [hasAnimated]);

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-white to-portfolio-light/50">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl lg:text-5xl font-black text-center mb-16 text-gradient-primary">
          About Me
        </h2>

        <div className="grid lg:grid-cols-3 gap-12 items-start">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <div className="prose prose-lg text-portfolio-gray max-w-none">
              <p className="text-xl leading-relaxed">
                I am a passionate and diligent <strong className="text-portfolio-primary">Computer Science student (AI & ML)</strong> at Pragati Engineering College, expecting to graduate in 2026. With a strong academic record (CGPA: 8.5) and a keen interest in emerging technologies, I am actively building my expertise in <strong className="text-portfolio-secondary">Artificial Intelligence, Machine Learning, and Robotics Process Automation (RPA)</strong>.
              </p>
            </div>

            {/* Highlights */}
            <div className="grid md:grid-cols-3 gap-6">
              {highlights.map((highlight, index) => {
                const Icon = highlight.icon;
                return (
                  <div
                    key={index}
                    className="card-elegant group hover:scale-105 transition-all duration-300"
                  >
                    <div className="flex items-center space-x-4">
                      <div className={`p-3 rounded-xl bg-gradient-to-r from-portfolio-primary/10 to-portfolio-secondary/10 ${highlight.color} group-hover:scale-110 transition-transform`}>
                        <Icon className="w-6 h-6" />
                      </div>
                      <span className="font-semibold text-portfolio-dark">{highlight.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Fun Facts */}
            <div className="card-elegant ai-border">
              <h3 className="text-2xl font-bold text-portfolio-primary mb-6 flex items-center">
                <Zap className="w-6 h-6 mr-2 animate-ai-pulse" />
                Fun Facts
              </h3>
              <ul className="space-y-4">
                {funFacts.map((fact, index) => (
                  <li key={index} className="flex items-start space-x-3 group">
                    <span className="text-2xl animate-ai-pulse" style={{ animationDelay: `${index * 0.5}s` }}>✨</span>
                    <span className="text-portfolio-gray group-hover:text-portfolio-primary transition-colors">
                      {fact}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Hobbies */}
            <div className="card-elegant">
              <h3 className="text-2xl font-bold text-portfolio-primary mb-6 flex items-center">
                <GraduationCap className="w-6 h-6 mr-2" />
                My Hobbies
              </h3>
              <ul className="space-y-4">
                {[
                  "🎵 Listening to songs",
                  "✏️ Pencil sketching", 
                  "👥 Spending time with family and friends"
                ].map((hobby, index) => (
                  <li key={index} className="flex items-start space-x-3 group">
                    <span className="text-lg">{hobby.split(" ")[0]}</span>
                    <span className="text-portfolio-gray group-hover:text-portfolio-primary transition-colors">
                      {hobby.split(" ").slice(1).join(" ")}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Stats */}
          <div ref={sectionRef} className="space-y-6">
            {stats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <div
                  key={index}
                  className="card-elegant text-center group hover:scale-105 transition-all duration-300"
                >
                  <div className="flex justify-center mb-4">
                    <div className="p-4 rounded-2xl bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white group-hover:scale-110 transition-transform">
                      <Icon className="w-8 h-8" />
                    </div>
                  </div>
                  <div className="text-4xl font-black text-gradient-primary mb-2">
                    {animatedStats[index]}+
                  </div>
                  <div className="text-portfolio-gray font-semibold">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}