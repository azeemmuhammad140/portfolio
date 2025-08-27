import { Mail, Linkedin, Phone } from "lucide-react";

export default function Footer() {
  const socialLinks = [
    {
      href: "mailto:azeem.muhammad140@gmail.com",
      icon: Mail,
      label: "Email"
    },
    {
      href: "https://linkedin.com/in/muhammad-azeem-b4304855",
      icon: Linkedin,
      label: "LinkedIn",
      external: true
    },
    {
      href: "tel:+966570738122",
      icon: Phone,
      label: "Phone"
    }
  ];

  return (
    <footer className="bg-secondary text-secondary-foreground py-12">
      <div className="container mx-auto px-4 lg:px-8">
        <div className="text-center">
          <h3 className="text-2xl font-bold mb-4" data-testid="footer-name">
            Muhammad Azeem
          </h3>
          <p className="text-secondary-foreground/80 mb-6" data-testid="footer-title">
            Lead Mobile Applications Developer
          </p>
          
          <div className="flex justify-center gap-6 mb-8">
            {socialLinks.map((link, index) => {
              const IconComponent = link.icon;
              return (
                <a
                  key={index}
                  href={link.href}
                  className="hover:text-primary transition-colors"
                  target={link.external ? "_blank" : undefined}
                  rel={link.external ? "noopener noreferrer" : undefined}
                  aria-label={link.label}
                  data-testid={`footer-social-${index}`}
                >
                  <IconComponent className="h-6 w-6" />
                </a>
              );
            })}
          </div>
          
          <p className="text-secondary-foreground/60 text-sm" data-testid="footer-copyright">
            © 2024 Muhammad Azeem. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
