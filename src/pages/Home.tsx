import { Link } from "react-router-dom";
import { Linkedin, Instagram, Mail, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import profilePhoto from "@/assets/profile-photo.jpg";

const Home = () => {
  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl">
        <div className="flex flex-col items-center text-center space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-1000">
          {/* Profile Photo */}
          <div className="relative">
            <div className="absolute inset-0 bg-accent/20 rounded-full blur-2xl" />
            <img
              src={profilePhoto}
              alt="Rosary Jane Garcia"
              className="relative w-48 h-48 rounded-full object-cover border-4 border-accent/30 shadow-2xl"
            />
          </div>

          {/* Name and Title */}
          <div className="space-y-2">
            <h1 className="text-5xl font-bold text-foreground">
              Rosary Jane Garcia
            </h1>
            <p className="text-xl text-muted-foreground">
              College Student | Aspiring IT Project Manager
            </p>
          </div>

          {/* Bio */}
          <Card className="p-6 max-w-2xl border-accent/20 bg-card/50 backdrop-blur-sm">
            <p className="text-foreground leading-relaxed">
              I am currently a Bachelor of Science in Information Technology student with a strong interest in both creative and development aspects of projects. I combine technical programming knowledge with a unique perspective that blends visual creativity with digital functionality.
            </p>
          </Card>

          {/* Contact Info */}
          <div className="flex flex-wrap justify-center gap-4 text-sm text-muted-foreground">
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-accent" />
              <span>Olongapo City</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-accent" />
              <span>rosaryjane.g@gmail.com</span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex gap-4">
            <Button asChild variant="default" size="lg" className="gap-2">
              <a href="https://www.linkedin.com/in/rosary-jane-garcia-2b2596317?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=android_app" target="_blank" rel="noopener noreferrer">
                <Linkedin className="w-5 h-5" />
                LinkedIn
              </a>
            </Button>
            <Button asChild variant="secondary" size="lg" className="gap-2">
              <a href="https://www.instagram.com/rosary_garcia/profilecard/?igsh=ZWdqcDBvZ283bTEy" target="_blank" rel="noopener noreferrer">
                <Instagram className="w-5 h-5" />
                Instagram
              </a>
            </Button>
          </div>

          {/* CTA Buttons */}
          <div className="flex gap-4 pt-4">
            <Button asChild variant="outline" size="lg">
              <Link to="/about">Learn More</Link>
            </Button>
            <Button asChild size="lg" className="bg-accent hover:bg-accent/90">
              <Link to="/contact">Get in Touch</Link>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
