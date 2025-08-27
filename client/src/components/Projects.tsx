import { Coins, Home, Activity, Layers, Eye, ExternalLink } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function Projects() {
  const projects = [
    {
      id: "lendo",
      title: "Lendo",
      icon: Coins,
      description: "Comprehensive finance app featuring loan management and crowdfunding capabilities. Led full architecture design and cross-platform development for iOS & Android.",
      technologies: ["React Native", "iOS", "Android", "Firebase"],
      image: "https://images.unsplash.com/photo-1563986768494-4dee2763ff3f?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      hasAppStore: false,
      hasDetails: true
    },
    {
      id: "iapartments",
      title: "iApartments",
      icon: Home,
      description: "IoT-enabled smart home application integrating various smart devices for property owners and residents. Features seamless device communication and automation.",
      technologies: ["Swift", "IoT", "Core Data", "HomeKit"],
      image: "https://pixabay.com/get/g09e254d280efa075e0df0b785988a7f4e3bdf23c3487be9673485ca01733de5dd12caadb7f5474fc3a824d58ae4e982235bda928f16f58bd9c91637cdb2148be_1280.jpg",
      hasAppStore: true,
      hasDetails: true
    },
    {
      id: "ontrack",
      title: "OnTrack",
      icon: Activity,
      description: "Comprehensive fitness and health application featuring workout tracking, nutrition logging, and community engagement tools for health-conscious users.",
      technologies: ["React Native", "HealthKit", "Social Features", "Analytics"],
      image: "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      hasAppStore: true,
      hasDetails: true
    },
    {
      id: "bounce-sweden",
      title: "Bounce Sweden",
      icon: Layers,
      description: "Cross-platform application architected using MVP-S design pattern with Core Data for local storage and priority-based UI card system for optimal user experience.",
      technologies: ["MVP-S Pattern", "Core Data", "UI Cards", "Cross-Platform"],
      image: "https://images.unsplash.com/photo-1551650975-87deedd944c3?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=300",
      hasAppStore: true,
      hasDetails: true
    }
  ];

  const getTechnologyClasses = (index: number) => {
    const variants = [
      "bg-primary/10 text-primary",
      "bg-secondary/10 text-secondary",
      "bg-accent/10 text-accent",
      "bg-muted text-muted-foreground"
    ];
    return `${variants[index % variants.length]} px-3 py-1 rounded-full text-sm`;
  };

  return (
    <section id="projects" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="projects-title">
            Featured Projects
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="projects-subtitle">
            Showcasing impactful mobile applications that demonstrate technical excellence and user-centric design
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {projects.map((project) => {
            const IconComponent = project.icon;
            
            return (
              <Card 
                key={project.id}
                className="project-card shadow-lg overflow-hidden scroll-fade"
                data-testid={`project-${project.id}`}
              >
                <img 
                  src={project.image} 
                  alt={`${project.title} application interface`}
                  className="w-full h-48 object-cover"
                  data-testid={`project-image-${project.id}`}
                />
                <CardContent className="p-8">
                  <div className="flex items-center mb-4">
                    <div className="bg-primary text-primary-foreground p-2 rounded-lg mr-3">
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <h3 className="text-xl font-bold" data-testid={`project-title-${project.id}`}>
                      {project.title}
                    </h3>
                  </div>
                  
                  <p className="text-muted-foreground mb-4" data-testid={`project-description-${project.id}`}>
                    {project.description}
                  </p>
                  
                  <div className="flex flex-wrap gap-2 mb-6" data-testid={`project-technologies-${project.id}`}>
                    {project.technologies.map((tech, index) => (
                      <span 
                        key={index}
                        className={getTechnologyClasses(index)}
                        data-testid={`project-tech-${project.id}-${index}`}
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex gap-4">
                    {project.hasDetails && (
                      <Button 
                        className="flex-1"
                        data-testid={`button-view-details-${project.id}`}
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        {project.hasAppStore ? "App Store" : "View Details"}
                      </Button>
                    )}
                    <Button 
                      variant="secondary"
                      size="icon"
                      data-testid={`button-external-link-${project.id}`}
                    >
                      <ExternalLink className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
