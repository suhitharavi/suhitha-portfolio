import { Download, Heart, Users, Lightbulb } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export const About = () => {
  return (
    <section id="about" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-12 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            About Me
          </h2>

          <Card className="glass-effect p-8 md:p-12 mb-12">
            <p className="text-lg text-foreground leading-relaxed mb-6">
              Hello! I'm <span className="font-semibold text-primary">Suhitha Ravi</span>, a passionate Full-Stack Developer with a love for creating elegant digital experiences. I thrive on transforming complex problems into simple, beautiful, and intuitive solutions.
            </p>
            <p className="text-lg text-foreground leading-relaxed mb-6">
              My journey in software development has been driven by curiosity and a commitment to continuous learning. I believe in writing clean, maintainable code and building applications that make a real difference in people's lives.
            </p>
            <p className="text-lg text-foreground leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, collaborating with teams to solve challenging problems, or contributing to open-source projects. I'm always excited to take on new challenges and grow as a developer.
            </p>
          </Card>

          <div className="grid md:grid-cols-3 gap-6 mb-12">
            <Card className="glass-effect p-6 text-center hover:shadow-glow transition-all duration-300">
              <Heart className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold text-lg mb-2">Passionate Learner</h3>
              <p className="text-muted-foreground text-sm">
                Always exploring new technologies and best practices
              </p>
            </Card>

            <Card className="glass-effect p-6 text-center hover:shadow-glow transition-all duration-300">
              <Users className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="font-semibold text-lg mb-2">Team Player</h3>
              <p className="text-muted-foreground text-sm">
                Strong collaboration and communication skills
              </p>
            </Card>

            <Card className="glass-effect p-6 text-center hover:shadow-glow transition-all duration-300">
              <Lightbulb className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="font-semibold text-lg mb-2">Problem Solver</h3>
              <p className="text-muted-foreground text-sm">
                Creative solutions to complex challenges
              </p>
            </Card>
          </div>

          <div className="text-center">
            <Button 
              size="lg"
              className="gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300"
              onClick={() => {
                window.open("/resume.pdf", "_blank");
              }}
            >
              <Download className="mr-2 h-5 w-5" />
              Download Resume
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
};
