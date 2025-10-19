import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const About = () => {
  const technicalSkills = [
    "Microsoft Office",
    "Word, PowerPoint, Excel, Publisher",
    "Photo Editing",
    "Graphic Design",
    "Photoshop, Canva",
    "Video Editing",
    "CapCut, Sony Vegas Pro",
  ];

  const softSkills = [
    "Creative",
    "Attention to detail",
    "Willingness to learn",
    "Open-Mindedness",
    "Punctual",
    "Strong team collaboration",
  ];

  return (
    <div className="min-h-screen pt-24 pb-16 px-4">
      <div className="container mx-auto max-w-4xl space-y-12">
        {/* Header */}
        <div className="text-center space-y-4 animate-in fade-in slide-in-from-top-4 duration-1000">
          <h1 className="text-4xl font-bold text-foreground">About Me</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Aspiring IT professional with a passion for creative problem-solving
          </p>
        </div>

        {/* Background */}
        <Card className="p-8 border-accent/20 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-150">
          <h2 className="text-2xl font-semibold text-foreground mb-4">Background</h2>
          <p className="text-foreground leading-relaxed mb-4">
            I am currently pursuing a Bachelor of Science in Information Technology at Gordon College, where I'm developing a strong foundation in both creative and technical aspects of technology.
          </p>
          <p className="text-foreground leading-relaxed">
            I aspire to become an IT Project Manager, combining my technical knowledge with creative problem-solving to lead projects effectively. My unique perspective blends visual creativity with digital functionality, allowing me to bring a fresh approach to technical challenges.
          </p>
        </Card>

        {/* Experience Highlights */}
        <Card className="p-8 border-accent/20 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-300">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Experience Highlights</h2>
          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-accent mb-2">
                Commission on Elections (COMELEC Olongapo City)
              </h3>
              <p className="text-sm text-muted-foreground mb-2">On-The-Job Trainee (Intern)</p>
              <ul className="list-disc list-inside text-foreground space-y-1 ml-4">
                <li>Provided frontline assistance to voters by issuing Voter's Certificates</li>
                <li>Performed data entry and document organization using the Voters Registry System</li>
                <li>Assisted in inventory preparation and chronological filing of documents</li>
              </ul>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-accent mb-2">
                CLR Graphics and Printing
              </h3>
              <p className="text-sm text-muted-foreground mb-2">On-The-Job Trainee (Intern)</p>
              <ul className="list-disc list-inside text-foreground space-y-1 ml-4">
                <li>Developed refined and digitized designs for promotional materials</li>
                <li>Edited and optimized layouts for print, ensuring high-quality visuals</li>
                <li>Enhanced existing designs to maintain client consistency and professionalism</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Skills */}
        <div className="grid md:grid-cols-2 gap-6 animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-500">
          <Card className="p-6 border-accent/20 bg-card/50 backdrop-blur-sm">
            <h2 className="text-xl font-semibold text-foreground mb-4">Technical Skills</h2>
            <div className="flex flex-wrap gap-2">
              {technicalSkills.map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-secondary/50">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>

          <Card className="p-6 border-accent/20 bg-card/50 backdrop-blur-sm">
            <h2 className="text-xl font-semibold text-foreground mb-4">Soft Skills</h2>
            <div className="flex flex-wrap gap-2">
              {softSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="border-accent/50">
                  {skill}
                </Badge>
              ))}
            </div>
          </Card>
        </div>

        {/* Education */}
        <Card className="p-8 border-accent/20 bg-card/50 backdrop-blur-sm animate-in fade-in slide-in-from-bottom-4 duration-1000 delay-700">
          <h2 className="text-2xl font-semibold text-foreground mb-6">Education</h2>
          <div className="space-y-4">
            <div>
              <h3 className="text-lg font-semibold text-accent">Gordon College</h3>
              <p className="text-foreground">Bachelor of Science in Information Technology</p>
              <p className="text-sm text-muted-foreground">Currently pursuing</p>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-accent">Mondriaan Aura College</h3>
              <p className="text-foreground">Technological Vocational Livelihood - Information and Communication Technology</p>
              <p className="text-sm text-muted-foreground">Major in Illustration and Animation</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default About;
