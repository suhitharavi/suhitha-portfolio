import { Card } from "@/components/ui/card";
import { GraduationCap, Award } from "lucide-react";

export const Education = () => {
  return (
    <section id="education" className="py-24 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Education & Achievements
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Academic background and certifications
          </p>

          <div className="space-y-8">
            <Card className="glass-effect p-8 hover:shadow-glow transition-all duration-300">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10">
                  <GraduationCap className="h-8 w-8 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-2">B.Tech in Information Technology</h3>
                  <p className="text-lg text-primary font-medium mb-1">Shri Vishnu Engineering College for Women</p>
                  <p className="text-muted-foreground mb-1">2022 - 2026</p>
                  <p className="text-muted-foreground">CGPA: 8.03 (Current)</p>
                </div>
              </div>
            </Card>

            <Card className="glass-effect p-8 hover:shadow-glow transition-all duration-300">
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-lg bg-accent/10">
                  <Award className="h-8 w-8 text-accent" />
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-semibold mb-4">Certifications & Achievements</h3>
                </div>
              </div>

              <div className="space-y-4 ml-16">
                <div className="border-l-2 border-primary pl-6 py-2">
                  <h4 className="font-semibold text-lg mb-1">Certifications</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Data Science with Python - Infosys Springboard</li>
                    <li>Java Programming Fundamentals - EdX (Galileo)</li>
                    <li>Cloud Computing Fundamentals - Infosys Springboard</li>
                  </ul>
                </div>

                <div className="border-l-2 border-accent pl-6 py-2">
                  <h4 className="font-semibold text-lg mb-1">Hackathons</h4>
                  <ul className="list-disc list-inside text-muted-foreground space-y-1">
                    <li>Bharatiya Antariksh Hackathon - Participated</li>
                    <li>Smart India Hackathon 2023 - Selected at college level</li>
                    <li>Smart India Hackathon 2024 - Selected at college level</li>
                  </ul>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};
