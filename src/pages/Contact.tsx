import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, Phone, MapPin, Linkedin, Instagram, Facebook } from "lucide-react";

const Contact = () => {
  const contactInfo = [
    {
      icon: Phone,
      label: "Phone",
      value: "+63 929 335 2497",
      href: "tel:+6392923352497",
    },
    {
      icon: Mail,
      label: "Email",
      value: "rosaryjane.g@gmail.com",
      href: "mailto:rosaryjane.g@gmail.com",
    },
    {
      icon: MapPin,
      label: "Location",
      value: "Gordon Heights, Olongapo City",
      href: null,
    },
  ];

  const socialLinks = [
    {
      icon: Linkedin,
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/rosary-jane-garcia-2b2596317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app",
      color: "hover:text-[#0A66C2]",
    },
    {
      icon: Instagram,
      label: "Instagram",
      href: "https://www.instagram.com/rosary_garcia/profilecard/?igsh=ZWdqcDBvZ283bTEy",
      color: "hover:text-[#E4405F]",
    },
    {
      icon: Facebook,
      label: "Facebook",
      href: "https://www.facebook.com/rosaryjane.garcia/",
      color: "hover:text-[#1877F2]",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="text-4xl font-bold text-foreground">Get In Touch</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Feel free to reach out for collaborations, opportunities, or just to say hello!
          </p>
        </div>

        {/* Contact Information */}
        <div className="grid md:grid-cols-3 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
          {contactInfo.map((item) => {
            const Icon = item.icon;
            const content = (
              <Card className="p-6 h-full border-accent/20 bg-card/50 backdrop-blur-sm hover:shadow-lg transition-all hover:border-accent/40 cursor-pointer">
                <div className="flex flex-col items-center text-center space-y-3">
                  <div className="p-3 rounded-full bg-accent/10">
                    <Icon className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <p className="font-semibold text-foreground mb-1">{item.label}</p>
                    <p className="text-sm text-muted-foreground">{item.value}</p>
                  </div>
                </div>
              </Card>
            );

            return item.href ? (
              <a key={item.label} href={item.href}>
                {content}
              </a>
            ) : (
              <div key={item.label}>{content}</div>
            );
          })}
        </div>

        {/* Social Media */}
        <Card className="p-8 border-accent/20 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <h2 className="text-2xl font-semibold text-foreground mb-6 text-center">
            Connect With Me
          </h2>
          <div className="flex justify-center gap-4">
            {socialLinks.map((social) => {
              const Icon = social.icon;
              return (
                <Button
                  key={social.label}
                  variant="outline"
                  size="lg"
                  asChild
                  className={`transition-all ${social.color}`}
                >
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="gap-2"
                  >
                    <Icon className="w-5 h-5" />
                    {social.label}
                  </a>
                </Button>
              );
            })}
          </div>
        </Card>

        {/* Call to Action */}
        <Card className="p-8 text-center border-accent/20 bg-gradient-to-br from-accent/5 to-secondary/5 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <h2 className="text-2xl font-semibold text-foreground mb-3">
            Looking for collaboration?
          </h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-accent hover:bg-accent/90"
          >
            <a href="mailto:rosaryjane.g@gmail.com">Send Me an Email</a>
          </Button>
        </Card>
      </div>
    </div>
  );
};

export default Contact;
