import { Card } from "@/components/ui/card";
import { Code2, Layout, Database, Server, Terminal } from "lucide-react";

interface Skill {
  name: string;
  level: number;
}

interface SkillCategory {
  title: string;
  icon: any;
  skills: Skill[];
  color: string;
}

export const Skills = () => {
  const skillCategories: SkillCategory[] = [
    {
      title: "Languages",
      icon: Code2,
      color: "text-primary",
      skills: [
        { name: "Java", level: 90 },
        { name: "Python", level: 75 },
        { name: "JavaScript", level: 85 },
      ],
    },
    {
      title: "Frontend",
      icon: Layout,
      color: "text-accent",
      skills: [
        { name: "HTML/CSS", level: 90 },
        { name: "React", level: 80 },
        { name: "Responsive Design", level: 85 },
      ],
    },
    {
      title: "Backend",
      icon: Server,
      color: "text-primary",
      skills: [
        { name: "Spring Boot", level: 85 },
        { name: "REST APIs", level: 80 },
        { name: "Microservices", level: 70 },
      ],
    },
    {
      title: "Database",
      icon: Database,
      color: "text-accent",
      skills: [
        { name: "MySQL", level: 85 },
        { name: "SQL", level: 80 },
      ],
    },
    {
      title: "Tools",
      icon: Terminal,
      color: "text-primary",
      skills: [
        { name: "Git", level: 85 },
        { name: "VS Code", level: 90 },
        { name: "IntelliJ IDEA", level: 85 },
      ],
    },
  ];

  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl md:text-5xl font-bold text-center mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
            Skills & Expertise
          </h2>
          <p className="text-center text-muted-foreground mb-16 text-lg">
            Technologies and tools I work with
          </p>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {skillCategories.map((category, idx) => {
              const Icon = category.icon;
              return (
                <Card
                  key={idx}
                  className="glass-effect p-8 hover:shadow-glow transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="flex items-center gap-3 mb-6">
                    <Icon className={`h-8 w-8 ${category.color}`} />
                    <h3 className="text-xl font-semibold">{category.title}</h3>
                  </div>
                  
                  <div className="space-y-4">
                    {category.skills.map((skill, skillIdx) => (
                      <div key={skillIdx}>
                        <div className="flex justify-between mb-2">
                          <span className="text-sm font-medium">{skill.name}</span>
                          <span className="text-sm text-muted-foreground">{skill.level}%</span>
                        </div>
                        <div className="h-2 bg-muted rounded-full overflow-hidden">
                          <div
                            className="h-full gradient-primary rounded-full transition-all duration-1000 ease-out"
                            style={{ width: `${skill.level}%` }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
