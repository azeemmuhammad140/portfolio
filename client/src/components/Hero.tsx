import { Mail, Phone, Linkedin, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Hero() {
  const handleDownloadResume = () => {
    // Create a downloadable PDF link - in a real app, this would link to the actual resume file
    const link = document.createElement('a');
    link.href = '/resume.pdf'; // This would be the actual resume file path
    link.download = 'Muhammad_Azeem_Resume.pdf';
    link.click();
  };

  return (
    <section id="home" className="gradient-bg hero-pattern min-h-screen flex items-center pt-16">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="text-center lg:text-left">
            <h1 className="text-4xl lg:text-6xl font-bold text-primary-foreground mb-6" data-testid="hero-name">
              Muhammad Azeem
            </h1>
            <h2 className="text-xl lg:text-2xl text-primary-foreground/90 mb-6" data-testid="hero-title">
              Lead Mobile Applications Developer
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 max-w-lg" data-testid="hero-description">
              10+ years of experience crafting high-performance mobile applications for iOS and React Native. 
              Passionate about leading teams and delivering exceptional user experiences.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start mb-8">
              <Button asChild className="bg-primary-foreground text-primary hover:bg-primary-foreground/90">
                <a href="#contact" data-testid="button-contact">
                  Get In Touch
                </a>
              </Button>
              <Button 
                variant="outline" 
                className="border-2 border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
                onClick={handleDownloadResume}
                data-testid="button-download-resume"
              >
                <Download className="mr-2 h-4 w-4" />
                Download Resume
              </Button>
            </div>

            <div className="flex justify-center lg:justify-start gap-6">
              <a 
                href="mailto:azeem.muhammad140@gmail.com" 
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
                data-testid="link-email"
              >
                <Mail className="h-6 w-6" />
              </a>
              <a 
                href="https://linkedin.com/in/muhammad-azeem-b4304855" 
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
                target="_blank"
                rel="noopener noreferrer"
                data-testid="link-linkedin"
              >
                <Linkedin className="h-6 w-6" />
              </a>
              <a 
                href="tel:+966570738122" 
                className="text-primary-foreground hover:text-primary-foreground/80 transition-colors"
                data-testid="link-phone"
              >
                <Phone className="h-6 w-6" />
              </a>
            </div>
          </div>

          <div className="relative">
            <img 
              src="https://images.unsplash.com/photo-1461749280684-dccba630e2f6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600" 
              alt="Professional developer workspace with multiple monitors showing code" 
              className="rounded-2xl shadow-2xl w-full h-auto"
              data-testid="hero-image"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-primary/20 to-transparent rounded-2xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
