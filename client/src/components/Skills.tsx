export default function Skills() {
  const skillCategories = [
    {
      title: "Languages & Frameworks",
      skills: [
        { name: "React Native", variant: "primary" },
        { name: "Swift", variant: "secondary" },
        { name: "TypeScript", variant: "accent" },
        { name: "Objective-C", variant: "muted" },
        { name: "PWA", variant: "outline" }
      ]
    },
    {
      title: "Tools & Platforms",
      skills: [
        { name: "Firebase", variant: "primary" },
        { name: "Xcode", variant: "secondary" },
        { name: "Android Studio", variant: "accent" },
        { name: "Git", variant: "muted" },
        { name: "Jira", variant: "outline" }
      ]
    },
    {
      title: "Best Practices",
      skills: [
        { name: "TDD", variant: "primary" },
        { name: "CI/CD", variant: "secondary" },
        { name: "Agile/Scrum", variant: "accent" },
        { name: "App Architecture", variant: "muted" },
        { name: "IoT Integration", variant: "outline" }
      ]
    },
    {
      title: "Leadership",
      skills: [
        { name: "Team Leadership", variant: "primary" },
        { name: "Mentorship", variant: "secondary" },
        { name: "Architecture Design", variant: "accent" },
        { name: "Code Review", variant: "muted" },
        { name: "Project Management", variant: "outline" }
      ]
    }
  ];

  const getSkillClasses = (variant: string) => {
    const baseClasses = "skill-badge px-4 py-2 rounded-lg text-center font-medium";
    
    switch (variant) {
      case "primary":
        return `${baseClasses} bg-primary text-primary-foreground`;
      case "secondary":
        return `${baseClasses} bg-secondary text-secondary-foreground`;
      case "accent":
        return `${baseClasses} bg-accent text-accent-foreground`;
      case "muted":
        return `${baseClasses} bg-muted text-muted-foreground`;
      case "outline":
        return `${baseClasses} bg-card border border-border text-card-foreground`;
      default:
        return `${baseClasses} bg-card border border-border text-card-foreground`;
    }
  };

  return (
    <section id="skills" className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="skills-title">
            Technical Expertise
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="skills-subtitle">
            Comprehensive skill set spanning mobile development, architecture, and team leadership
          </p>
        </div>

        <div className="grid lg:grid-cols-4 md:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {skillCategories.map((category, categoryIndex) => (
            <div key={categoryIndex} className="scroll-fade" data-testid={`skill-category-${categoryIndex}`}>
              <h3 className="text-lg font-semibold mb-6 text-center" data-testid={`skill-category-title-${categoryIndex}`}>
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div 
                    key={skillIndex}
                    className={getSkillClasses(skill.variant)}
                    data-testid={`skill-${categoryIndex}-${skillIndex}`}
                  >
                    {skill.name}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
