import { Github, ExternalLink, Bot, BookOpen, Users, Globe, Sparkles } from "lucide-react";
import { Button } from "./ui/button";

const projects = [
  {
    id: 1,
    title: "StudyMuse",
    description: "A multi-functional AI study buddy powered by OpenAI's API for text summarization, writing improvement, and conceptual explanations.",
    icon: Bot,
    tech: ["Python", "OpenAI API", "Web Interface"],
    links: {
      github: "https://github.com/MeghanaYerramsetti/StudyMuse",
    },
    color: "from-portfolio-primary to-portfolio-secondary",
    featured: true,
  },
  {
    id: 2,
    title: "Contact Book",
    description: "A Python-based contact management system with full CRUD functionality and JSON for seamless data storage and retrieval.",
    icon: BookOpen,
    tech: ["Python", "JSON", "CRUD Operations"],
    links: {
      github: "https://github.com/MeghanaYerramsetti/ContactBook",
    },
    color: "from-portfolio-secondary to-portfolio-accent",
  },
  {
    id: 3,
    title: "Sports Team Manager",
    description: "A simple yet effective Python program designed to manage a sports team, demonstrating OOP principles.",
    icon: Users,
    tech: ["Python", "OOP"],
    links: {
      github: "https://github.com/MeghanaYerramsetti/SportsTeamManager",
    },
    color: "from-portfolio-accent to-portfolio-primary",
  },
  {
    id: 4,
    title: "Personal Portfolio",
    description: "A responsive website designed to showcase my technical skills, certifications, and project experiences.",
    icon: Globe,
    tech: ["HTML", "CSS", "JavaScript", "React"],
    links: {
      demo: "https://meghanayerramsetti.github.io/My-Portfolio/",
    },
    color: "from-portfolio-success to-portfolio-secondary",
  },
];

export default function ProjectsSection() {
  return (
    <section id="projects" className="py-20 bg-gradient-to-br from-white to-portfolio-light/50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-6 text-gradient-primary">
            Featured Projects
          </h2>
          <p className="text-xl text-portfolio-gray max-w-3xl mx-auto">
            Explore my latest work showcasing AI, machine learning, and web development skills
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div
                key={project.id}
                className={`card-elegant group hover:scale-105 transition-all duration-500 ${
                  project.featured ? 'md:col-span-2 lg:col-span-1' : ''
                }`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                {/* Project Icon */}
                <div className="flex items-start justify-between mb-6">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${project.color} p-4 group-hover:scale-110 transition-transform`}>
                    <Icon className="w-full h-full text-white" />
                  </div>
                  {project.featured && (
                    <div className="flex items-center space-x-1 bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white px-3 py-1 rounded-full text-sm font-semibold animate-ai-pulse">
                      <Sparkles className="w-4 h-4" />
                      <span>Featured</span>
                    </div>
                  )}
                </div>

                {/* Project Content */}
                <h3 className="text-2xl font-bold text-portfolio-dark mb-4 group-hover:text-portfolio-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-portfolio-gray mb-6 leading-relaxed">
                  {project.description}
                </p>

                {/* Tech Stack */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1 bg-portfolio-primary/10 text-portfolio-primary rounded-full text-sm font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Project Links */}
                <div className="flex gap-4">
                  {project.links.github && (
                    <Button
                      variant="outline"
                      size="sm"
                      className="group-hover:scale-105 transition-transform"
                      onClick={() => window.open(project.links.github, '_blank')}
                    >
                      <Github className="w-4 h-4 mr-2" />
                      Code
                    </Button>
                  )}
                  {project.links.demo && (
                    <Button
                      variant="portfolio-primary"
                      size="sm"
                      className="group-hover:scale-105 transition-transform"
                      onClick={() => window.open(project.links.demo, '_blank')}
                    >
                      <ExternalLink className="w-4 h-4 mr-2" />
                      Live Demo
                    </Button>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center">
          <div className="card-elegant ai-border max-w-2xl mx-auto">
            <div className="flex justify-center mb-6">
              <div className="w-16 h-16 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-secondary flex items-center justify-center animate-ai-pulse">
                <Github className="w-8 h-8 text-white" />
              </div>
            </div>
            <h3 className="text-2xl font-bold text-portfolio-primary mb-4">
              Want to see more?
            </h3>
            <p className="text-portfolio-gray mb-6">
              Check out my GitHub for more projects and contributions to open source
            </p>
            <Button
              variant="portfolio-primary"
              size="lg"
              onClick={() => window.open('https://github.com/MeghanaYerramsetti', '_blank')}
              className="group"
            >
              <Github className="w-5 h-5 mr-2 group-hover:rotate-12 transition-transform" />
              Visit GitHub Profile
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}