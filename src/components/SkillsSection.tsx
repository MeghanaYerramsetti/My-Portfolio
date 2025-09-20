import { 
  Brain, 
  Database, 
  Code, 
  Bot, 
  TrendingUp, 
  Wrench,
  Sparkles
} from "lucide-react";

const programmingLanguages = [
  { name: "Python", icon: "🐍", level: 90 },
  { name: "Java", icon: "☕", level: 60 },
  { name: "C", icon: "⚙️", level: 75 },
  { name: "SQL", icon: "🗄️", level: 85 },
  { name: "HTML5", icon: "🌐", level: 90 },
  { name: "CSS3", icon: "🎨", level: 85 },
];

const technologies = [
  { name: "Data Structures & Algorithms", icon: Code, color: "from-portfolio-primary to-portfolio-secondary" },
  { name: "Artificial Intelligence", icon: Brain, color: "from-portfolio-secondary to-portfolio-accent" },
  { name: "Machine Learning", icon: TrendingUp, color: "from-portfolio-accent to-portfolio-primary" },
  { name: "Robotic Process Automation", icon: Bot, color: "from-portfolio-primary to-portfolio-success" },
  { name: "Data Analytics", icon: Database, color: "from-portfolio-secondary to-portfolio-primary" },
];

const tools = [
  "UiPath", "Blue Prism", "ServiceNow", "Git", "GitHub"
];

export default function SkillsSection() {
  return (
    <section id="skills" className="py-20 bg-gradient-to-br from-portfolio-light/30 to-white">
      <div className="container mx-auto px-6">
        <h2 className="text-4xl lg:text-5xl font-black text-center mb-16 text-gradient-primary">
          Tech Stack & Skills
        </h2>

        <div className="space-y-16">
          {/* Programming Languages */}
          <div>
            <h3 className="text-2xl font-bold text-portfolio-dark mb-8 flex items-center">
              <Code className="w-6 h-6 mr-3 text-portfolio-primary" />
              Programming Languages
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {programmingLanguages.map((lang, index) => (
                <div
                  key={lang.name}
                  className="card-elegant group hover:scale-105 transition-all duration-300"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center space-x-3">
                      <span className="text-3xl group-hover:scale-110 transition-transform">
                        {lang.icon}
                      </span>
                      <span className="font-bold text-portfolio-dark">{lang.name}</span>
                    </div>
                    <span className="text-sm font-semibold text-portfolio-primary">{lang.level}%</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
                    <div 
                      className="h-full bg-gradient-to-r from-portfolio-primary to-portfolio-secondary transition-all duration-1000 ease-out rounded-full"
                      style={{ width: `${lang.level}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Technologies & Concepts */}
          <div>
            <h3 className="text-2xl font-bold text-portfolio-dark mb-8 flex items-center">
              <Brain className="w-6 h-6 mr-3 text-portfolio-secondary animate-ai-pulse" />
              Technologies & Concepts
            </h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {technologies.map((tech, index) => {
                const Icon = tech.icon;
                return (
                  <div
                    key={tech.name}
                    className="card-elegant group hover:scale-105 transition-all duration-300 text-center"
                    style={{ animationDelay: `${index * 150}ms` }}
                  >
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-r ${tech.color} p-4 group-hover:scale-110 transition-transform`}>
                      <Icon className="w-full h-full text-white" />
                    </div>
                    <h4 className="font-bold text-portfolio-dark group-hover:text-portfolio-primary transition-colors">
                      {tech.name}
                    </h4>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Tools & Platforms */}
          <div>
            <h3 className="text-2xl font-bold text-portfolio-dark mb-8 flex items-center">
              <Wrench className="w-6 h-6 mr-3 text-portfolio-accent" />
              Tools & Platforms
            </h3>
            <div className="flex flex-wrap gap-4 justify-center">
              {tools.map((tool, index) => (
                <div
                  key={tool}
                  className="group cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div className="btn-ai-magic group-hover:scale-110 transition-all duration-300 flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 animate-ai-pulse" />
                    <span className="font-semibold">{tool}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* AI Skills Highlight */}
          <div className="card-elegant ai-border text-center">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-secondary flex items-center justify-center animate-ai-pulse">
                <Brain className="w-10 h-10 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-portfolio-primary mb-4">
              AI & ML Specialization
            </h3>
            <p className="text-portfolio-gray text-lg max-w-2xl mx-auto">
              Focused on developing intelligent systems that learn, adapt, and solve complex problems. 
              My expertise spans from traditional machine learning algorithms to modern AI applications 
              and robotic process automation.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}