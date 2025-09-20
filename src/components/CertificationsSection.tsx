import { Award, Sparkles, CheckCircle } from "lucide-react";

const certifications = [
  {
    id: 1,
    provider: "ServiceNow",
    title: "Certified System Administrator | Certified Application Developer | Micro-Certifications",
    icon: "🔧",
    color: "from-portfolio-primary to-portfolio-secondary",
    featured: true,
  },
  {
    id: 2,
    provider: "Google", 
    title: "AI/ML Virtual Internship | Android Developer Virtual Internship",
    icon: "🔍",
    color: "from-portfolio-secondary to-portfolio-accent",
    featured: true,
  },
  {
    id: 3,
    provider: "UiPath & Blue Prism",
    title: "RPA Developer Virtual Internship",
    icon: "🤖",
    color: "from-portfolio-accent to-portfolio-primary",
  },
  {
    id: 4,
    provider: "Salesforce",
    title: "AI Associate Certification",
    icon: "☁️",
    color: "from-portfolio-primary to-portfolio-success",
  },
  {
    id: 5,
    provider: "Accenture",
    title: "Data Analytics and Visualization Job Simulation",
    icon: "📊",
    color: "from-portfolio-success to-portfolio-secondary",
  },
  {
    id: 6,
    provider: "HackerRank",
    title: "Python (Basic) | SQL (Basic & Intermediate)",
    icon: "💻",
    color: "from-portfolio-secondary to-portfolio-primary",
  },
];

export default function CertificationsSection() {
  return (
    <section id="certifications" className="py-20 bg-gradient-to-br from-portfolio-light/30 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-black mb-6 text-gradient-primary">
            Certifications & Achievements
          </h2>
          <p className="text-xl text-portfolio-gray max-w-3xl mx-auto">
            Professional certifications and virtual internships that validate my technical expertise
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={`card-elegant group hover:scale-105 transition-all duration-500 ${
                cert.featured ? 'ring-2 ring-portfolio-primary/30' : ''
              }`}
              style={{ animationDelay: `${index * 150}ms` }}
            >
              {/* Header */}
              <div className="flex items-start justify-between mb-6">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-r ${cert.color} p-4 group-hover:scale-110 transition-transform flex items-center justify-center text-2xl`}>
                  {cert.icon}
                </div>
                {cert.featured && (
                  <div className="flex items-center space-x-1 bg-gradient-to-r from-portfolio-primary to-portfolio-secondary text-white px-3 py-1 rounded-full text-sm font-semibold animate-ai-pulse">
                    <Sparkles className="w-4 h-4" />
                    <span>Featured</span>
                  </div>
                )}
              </div>

              {/* Content */}
              <h3 className="text-xl font-bold text-portfolio-primary mb-3 group-hover:text-portfolio-secondary transition-colors">
                {cert.provider}
              </h3>
              <p className="text-portfolio-gray leading-relaxed mb-4">
                {cert.title}
              </p>

              {/* Verification Badge */}
              <div className="flex items-center space-x-2 text-portfolio-success">
                <CheckCircle className="w-5 h-5" />
                <span className="text-sm font-semibold">Verified Certification</span>
              </div>
            </div>
          ))}
        </div>

        {/* Achievement Stats */}
        <div className="grid md:grid-cols-3 gap-8 mb-12">
          {[
            { number: "10+", label: "Total Certifications", icon: Award },
            { number: "9+", label: "Virtual Internships", icon: Sparkles },
            { number: "5+", label: "Technology Domains", icon: CheckCircle },
          ].map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="card-elegant text-center group hover:scale-105 transition-all duration-300"
              >
                <div className="flex justify-center mb-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-portfolio-primary to-portfolio-secondary flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                </div>
                <div className="text-4xl font-black text-gradient-primary mb-2">
                  {stat.number}
                </div>
                <div className="text-portfolio-gray font-semibold">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Continuous Learning Message */}
        <div className="card-elegant ai-border text-center max-w-3xl mx-auto">
          <div className="flex justify-center mb-6">
            <div className="w-20 h-20 rounded-full bg-gradient-to-r from-portfolio-primary to-portfolio-secondary flex items-center justify-center animate-ai-pulse">
              <Award className="w-10 h-10 text-white" />
            </div>
          </div>
          <h3 className="text-2xl font-bold text-portfolio-primary mb-4">
            Continuous Learning Journey
          </h3>
          <p className="text-portfolio-gray text-lg leading-relaxed">
            These certifications represent my commitment to staying updated with the latest technologies 
            and industry best practices. I believe in continuous learning and regularly pursue new 
            certifications to expand my skill set in AI, ML, and emerging technologies.
          </p>
        </div>
      </div>
    </section>
  );
}