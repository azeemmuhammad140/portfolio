import { Crown, Smartphone, CheckCircle } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Experience() {
  const experiences = [
    {
      id: "lendo",
      title: "Lead Mobile Application Developer",
      company: "Lendo",
      location: "Riyadh, Saudi Arabia",
      period: "07/2022 – Present",
      icon: Crown,
      achievements: [
        "Lead and mentor a team of 6 mobile developers",
        "Reduced production bugs by 30% through TDD implementation",
        "Shortened release cycles from 2 weeks to 3 days"
      ],
      image: "https://images.unsplash.com/photo-1497366216548-37526070297c?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    },
    {
      id: "dpl",
      title: "Senior Mobile Developer",
      company: "DPL",
      location: "Islamabad, Pakistan",
      period: "09/2017 – 06/2022",
      icon: Smartphone,
      achievements: [
        "Delivered apps with IoT integrations for 100K+ users",
        "Reduced feature delivery time by 25%",
        "Cut regression issues by 40% through CI/CD"
      ],
      image: "https://images.unsplash.com/photo-1555774698-0b77e0d5fac6?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&h=400"
    }
  ];

  const earlierExperience = [
    {
      title: "Senior iOS Developer",
      company: "Arkhitech",
      period: "2015-2017",
      description: "Enhanced Howmuch.pk app, reduced crash rate by 35%"
    },
    {
      title: "iOS Developer",
      company: "Dynamologic Solutions",
      period: "2014-2015",
      description: "Developed multiple iOS apps, reduced load times by 20%"
    }
  ];

  return (
    <section id="experience" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="experience-title">
            Professional Journey
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="experience-subtitle">
            A decade of mobile development excellence across leading organizations
          </p>
        </div>

        <div className="relative timeline-line max-w-6xl mx-auto">
          {experiences.map((exp, index) => {
            const IconComponent = exp.icon;
            const isEven = index % 2 === 0;
            
            return (
              <div 
                key={exp.id}
                className={`flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} items-center mb-16 scroll-fade`}
                data-testid={`experience-${exp.id}`}
              >
                <div className={`md:w-1/2 ${isEven ? 'md:pr-8' : 'md:pl-8'} mb-8 md:mb-0`}>
                  <Card className="shadow-lg">
                    <CardContent className="p-8">
                      <div className="flex items-center mb-4">
                        <div className="bg-primary text-primary-foreground p-3 rounded-lg mr-4">
                          <IconComponent className="h-6 w-6" />
                        </div>
                        <div>
                          <h3 className="text-xl font-bold" data-testid={`experience-title-${exp.id}`}>
                            {exp.title}
                          </h3>
                          <p className="text-muted-foreground" data-testid={`experience-company-${exp.id}`}>
                            {exp.company} • {exp.location}
                          </p>
                        </div>
                      </div>
                      <p className="text-sm text-muted-foreground mb-4" data-testid={`experience-period-${exp.id}`}>
                        {exp.period}
                      </p>
                      <ul className="space-y-2 text-sm">
                        {exp.achievements.map((achievement, achievementIndex) => (
                          <li key={achievementIndex} className="flex items-start">
                            <CheckCircle className="text-primary mt-1 mr-2 flex-shrink-0 h-4 w-4" />
                            <span data-testid={`experience-achievement-${exp.id}-${achievementIndex}`}>
                              {achievement}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </Card>
                </div>
                <div className={`md:w-1/2 ${isEven ? 'md:pl-8' : 'md:pr-8'}`}>
                  <img 
                    src={exp.image} 
                    alt={`${exp.title} at ${exp.company}`}
                    className="rounded-xl shadow-lg w-full h-auto"
                    data-testid={`experience-image-${exp.id}`}
                  />
                </div>
              </div>
            );
          })}

          {/* Earlier Experience Summary */}
          <div className="text-center scroll-fade">
            <Card className="max-w-2xl mx-auto">
              <CardContent className="p-8">
                <h3 className="text-xl font-bold mb-4" data-testid="earlier-experience-title">
                  Earlier Experience
                </h3>
                <div className="grid md:grid-cols-2 gap-6 text-sm">
                  {earlierExperience.map((exp, index) => (
                    <div key={index} data-testid={`earlier-experience-${index}`}>
                      <h4 className="font-semibold text-primary" data-testid={`earlier-title-${index}`}>
                        {exp.title}
                      </h4>
                      <p className="text-muted-foreground" data-testid={`earlier-company-${index}`}>
                        {exp.company} • {exp.period}
                      </p>
                      <p className="mt-2" data-testid={`earlier-description-${index}`}>
                        {exp.description}
                      </p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
