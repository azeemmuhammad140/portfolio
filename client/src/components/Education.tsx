import { GraduationCap, Award } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

export default function Education() {
  const education = [
    {
      degree: "Master of Computer Science",
      institution: "SS CASE",
      period: "2019 – 2021"
    },
    {
      degree: "Bachelor of Information and Communication Systems Engineering",
      institution: "SEECS, NUST",
      period: "2009 – 2013"
    }
  ];

  const certifications = [
    {
      title: "Outstanding Solution Architect",
      provider: "Udemy",
      year: "2022"
    },
    {
      title: "Redux-Toolkit & RTK Query with React JS",
      provider: "Udemy",
      year: "2021"
    },
    {
      title: "Test-Driven Development with React",
      provider: "Udemy",
      year: "2020"
    }
  ];

  return (
    <section className="py-20">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="education-title">
            Education & Certifications
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="education-subtitle">
            Continuous learning and formal education in computer science and software engineering
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {/* Education */}
          <div className="scroll-fade">
            <h3 className="text-xl font-bold mb-6 flex items-center" data-testid="education-section-title">
              <GraduationCap className="text-primary mr-3 h-6 w-6" />
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu, index) => (
                <Card key={index} className="shadow-lg" data-testid={`education-${index}`}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold text-lg" data-testid={`education-degree-${index}`}>
                      {edu.degree}
                    </h4>
                    <p className="text-muted-foreground" data-testid={`education-institution-${index}`}>
                      {edu.institution}
                    </p>
                    <p className="text-sm text-muted-foreground mt-1" data-testid={`education-period-${index}`}>
                      {edu.period}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>

          {/* Certifications */}
          <div className="scroll-fade">
            <h3 className="text-xl font-bold mb-6 flex items-center" data-testid="certifications-section-title">
              <Award className="text-primary mr-3 h-6 w-6" />
              Certifications
            </h3>
            <div className="space-y-4">
              {certifications.map((cert, index) => (
                <Card key={index} className="shadow-lg" data-testid={`certification-${index}`}>
                  <CardContent className="p-6">
                    <h4 className="font-semibold" data-testid={`certification-title-${index}`}>
                      {cert.title}
                    </h4>
                    <p className="text-muted-foreground text-sm" data-testid={`certification-provider-${index}`}>
                      {cert.provider} • {cert.year}
                    </p>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
