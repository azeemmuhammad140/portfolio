import { useState } from "react";
import { Mail, Phone, MapPin, Linkedin, Send } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import { apiRequest } from "@/lib/queryClient";
import type { InsertContactMessage } from "@shared/schema";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const { toast } = useToast();

  const contactMutation = useMutation({
    mutationFn: (data: InsertContactMessage) => 
      apiRequest("POST", "/api/contact", data),
    onSuccess: () => {
      toast({
        title: "Message Sent!",
        description: "Thank you for your message. I will get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
    },
    onError: (error) => {
      toast({
        title: "Error",
        description: "Failed to send message. Please try again.",
        variant: "destructive",
      });
    },
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    contactMutation.mutate(formData);
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const contactInfo = [
    {
      icon: Mail,
      title: "Email",
      value: "azeem.muhammad140@gmail.com",
      href: "mailto:azeem.muhammad140@gmail.com",
      variant: "primary"
    },
    {
      icon: Phone,
      title: "Phone",
      value: "+966 570 738 122",
      href: "tel:+966570738122",
      variant: "secondary"
    },
    {
      icon: MapPin,
      title: "Location",
      value: "Riyadh, Saudi Arabia",
      href: null,
      variant: "accent"
    },
    {
      icon: Linkedin,
      title: "LinkedIn",
      value: "linkedin.com/in/muhammad-azeem-b4304855",
      href: "https://linkedin.com/in/muhammad-azeem-b4304855",
      variant: "muted"
    }
  ];

  const getIconClasses = (variant: string) => {
    const baseClasses = "p-3 rounded-lg mr-4";
    
    switch (variant) {
      case "primary":
        return `${baseClasses} bg-primary text-primary-foreground`;
      case "secondary":
        return `${baseClasses} bg-secondary text-secondary-foreground`;
      case "accent":
        return `${baseClasses} bg-accent text-accent-foreground`;
      case "muted":
        return `${baseClasses} bg-muted text-muted-foreground`;
      default:
        return `${baseClasses} bg-primary text-primary-foreground`;
    }
  };

  return (
    <section id="contact" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center mb-16 scroll-fade">
          <h2 className="text-3xl lg:text-4xl font-bold mb-4" data-testid="contact-title">
            Let's Connect
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto" data-testid="contact-subtitle">
            Ready to discuss your next mobile project or explore opportunities together
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 max-w-6xl mx-auto">
          {/* Contact Information */}
          <div className="scroll-fade">
            <h3 className="text-xl font-bold mb-8" data-testid="contact-info-title">
              Get In Touch
            </h3>
            <div className="space-y-6">
              {contactInfo.map((info, index) => {
                const IconComponent = info.icon;
                const content = (
                  <div className="flex items-center" data-testid={`contact-info-${index}`}>
                    <div className={getIconClasses(info.variant)}>
                      <IconComponent className="h-6 w-6" />
                    </div>
                    <div>
                      <h4 className="font-semibold" data-testid={`contact-info-title-${index}`}>
                        {info.title}
                      </h4>
                      <p className="text-muted-foreground" data-testid={`contact-info-value-${index}`}>
                        {info.value}
                      </p>
                    </div>
                  </div>
                );

                return info.href ? (
                  <a 
                    key={index}
                    href={info.href}
                    className="block hover:opacity-80 transition-opacity"
                    target={info.href.startsWith('http') ? '_blank' : undefined}
                    rel={info.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                  >
                    {content}
                  </a>
                ) : (
                  <div key={index}>{content}</div>
                );
              })}
            </div>
          </div>

          {/* Contact Form */}
          <div className="scroll-fade">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input
                      id="name"
                      name="name"
                      type="text"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="Your name"
                      required
                      data-testid="input-name"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="your.email@example.com"
                      required
                      data-testid="input-email"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="subject">Subject</Label>
                    <Input
                      id="subject"
                      name="subject"
                      type="text"
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder="Project inquiry"
                      required
                      data-testid="input-subject"
                    />
                  </div>
                  
                  <div>
                    <Label htmlFor="message">Message</Label>
                    <Textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder="Tell me about your project..."
                      rows={5}
                      required
                      data-testid="textarea-message"
                    />
                  </div>
                  
                  <Button 
                    type="submit" 
                    className="w-full"
                    disabled={contactMutation.isPending}
                    data-testid="button-send-message"
                  >
                    <Send className="mr-2 h-4 w-4" />
                    {contactMutation.isPending ? "Sending..." : "Send Message"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
}
