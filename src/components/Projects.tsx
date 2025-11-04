import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, Github } from "lucide-react";
import carRentalImg from "@/assets/car-rental-project.jpg";
import heartDiseaseImg from "@/assets/heart-disease-project.jpg";

interface Project {
  title: string;
  description: string;
  tech: string[];
  image: string;
  github?: string;
  demo?: string;
}

export const Projects = () => {
  const projects: Project[] = [
    {
      title: "Car Rental System",
      description: "A full-stack web application for car rental management with user authentication, booking system, and admin dashboard. Features include real-time availability tracking, payment processing, and comprehensive vehicle management.",
      tech: ["Spring Boot", "MySQL", "React", "REST API"],
      image: carRentalImg,
      github: "#",
    },
    {
      title: "Heart Disease Prediction",
      description: "Machine learning-based system to predict heart disease risk using patient health data. Implements multiple ML algorithms with data visualization and achieves high accuracy in risk assessment.",
      tech: ["Python", "Machine Learning", "Data Analysis", "scikit-learn"],
      image: heartDiseaseImg,
      github: "#",
    },
  ];

  return (
    <section id="projects" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Featured Projects
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Some of my recent work
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, idx) => (
              <Card
                key={idx}
                className="glass-effect overflow-hidden hover:shadow-glow transition-all duration-300 hover:-translate-y-2"
              >
                <div className="aspect-video overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                  />
                </div>
                
                <div className="p-6">
                  <h3 className="text-2xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground mb-4 leading-relaxed">
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.tech.map((tech, techIdx) => (
                      <span
                        key={techIdx}
                        className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4">
                    {project.github && (
                      <Button
                        variant="outline"
                        size="sm"
                        className="border-primary/50 hover:bg-primary/10"
                        onClick={() => window.open(project.github, "_blank")}
                      >
                        <Github className="mr-2 h-4 w-4" />
                        Code
                      </Button>
                    )}
                    {project.demo && (
                      <Button
                        size="sm"
                        className="gradient-primary text-primary-foreground"
                        onClick={() => window.open(project.demo, "_blank")}
                      >
                        <ExternalLink className="mr-2 h-4 w-4" />
                        Live Demo
                      </Button>
                    )}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
