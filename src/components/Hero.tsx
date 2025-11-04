import { ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroBg from "@/assets/hero-bg.jpg";

export const Hero = () => {
  const scrollToAbout = () => {
    document.getElementById("about")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      style={{
        backgroundImage: `linear-gradient(to bottom, hsl(var(--background) / 0.9), hsl(var(--background) / 0.95)), url(${heroBg})`,
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundAttachment: "fixed"
      }}
    >
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <div className="animate-fade-in">
            <h1 className="text-5xl md:text-7xl font-bold mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-accent">
              Suhitha Ravi
            </h1>
            <div className="text-xl md:text-2xl text-muted-foreground font-medium mb-6 space-y-2">
              <p>Full-Stack Developer</p>
              <p className="text-lg">Frontend Enthusiast | Aspiring Software Engineer</p>
            </div>
          </div>

          <div className="animate-slide-up" style={{ animationDelay: "0.2s", opacity: 0 }}>
            <p className="text-2xl md:text-3xl font-semibold text-foreground mb-8">
              Building smart, scalable & user-friendly digital solutions
            </p>
          </div>

          <div className="animate-slide-up flex flex-wrap gap-4 justify-center" style={{ animationDelay: "0.4s", opacity: 0 }}>
            <Button 
              size="lg" 
              className="gradient-primary text-primary-foreground hover:shadow-glow transition-all duration-300"
              onClick={() => document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })}
            >
              View My Work
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-2 hover:bg-accent hover:text-accent-foreground transition-all duration-300"
              onClick={() => document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" })}
            >
              Get In Touch
            </Button>
          </div>

          <div className="animate-float pt-12">
            <button
              onClick={scrollToAbout}
              className="text-muted-foreground hover:text-primary transition-colors duration-300"
              aria-label="Scroll to About section"
            >
              <ArrowDown className="h-8 w-8 animate-bounce" />
            </button>
          </div>
        </div>
      </div>

      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-background pointer-events-none" />
    </section>
  );
};
