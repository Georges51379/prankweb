import { Card } from "@/components/ui/card";
import { Users, Video, Award, TrendingUp } from "lucide-react";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";
import behindScenes from "@/assets/behind-scenes.jpg";

const About = () => {
  const team = [
    {
      name: "Mike Johnson",
      role: "Lead Prankster",
      image: team1,
      bio: "With over 10 years of experience, Mike has created some of the most iconic pranks in the industry.",
    },
    {
      name: "Sarah Williams",
      role: "Creative Director",
      image: team2,
      bio: "Sarah brings creativity and innovation to every prank, ensuring each one is unique and memorable.",
    },
    {
      name: "Tom Anderson",
      role: "Producer",
      image: team1,
      bio: "Tom manages the production side, coordinating crews and ensuring everything runs smoothly.",
    },
    {
      name: "Lisa Chen",
      role: "Video Editor",
      image: team2,
      bio: "Lisa's editing skills bring our pranks to life, creating the perfect timing for maximum impact.",
    },
  ];

  const timeline = [
    {
      year: "2018",
      title: "The Beginning",
      description: "Started with a simple YouTube channel and a dream to make people laugh.",
    },
    {
      year: "2019",
      title: "First Viral Video",
      description: "Our office prank video reached 1 million views in just 24 hours.",
    },
    {
      year: "2021",
      title: "TV Partnership",
      description: "Partnered with major TV networks to bring pranks to prime time.",
    },
    {
      year: "2023",
      title: "Global Expansion",
      description: "Expanded to international markets with pranks filmed around the world.",
    },
    {
      year: "2024",
      title: "50M Milestone",
      description: "Celebrated reaching 50 million total views across all platforms.",
    },
  ];

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Hero Section */}
        <div className="text-center mb-20 animate-fade-in">
          <h1 className="text-5xl font-bold mb-6 text-foreground">
            About PrankHub
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're a team of creative pranksters dedicated to bringing joy and laughter to millions
            of people around the world through innovative and hilarious content.
          </p>
        </div>

        {/* Mission Section */}
        <section className="mb-20 animate-fade-in">
          <div className="bg-gradient-to-r from-primary/10 to-accent/10 p-12 rounded-3xl border border-primary/20">
            <h2 className="text-3xl font-bold mb-6 text-center text-foreground">
              Our Mission
            </h2>
            <p className="text-lg text-muted-foreground text-center max-w-3xl mx-auto">
              To create genuine moments of laughter and surprise while maintaining respect and
              safety for everyone involved. We believe that humor has the power to bring people
              together and brighten their day.
            </p>
          </div>
        </section>

        {/* Stats Grid */}
        <section className="mb-20 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <Card className="p-6 text-center bg-card border-border hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <Video className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-3xl font-bold text-foreground mb-2">100+</h3>
              <p className="text-muted-foreground">Pranks Created</p>
            </Card>
            <Card className="p-6 text-center bg-card border-border hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <h3 className="text-3xl font-bold text-foreground mb-2">50M+</h3>
              <p className="text-muted-foreground">Happy Viewers</p>
            </Card>
            <Card className="p-6 text-center bg-card border-border hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <Award className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="text-3xl font-bold text-foreground mb-2">15+</h3>
              <p className="text-muted-foreground">Awards Won</p>
            </Card>
            <Card className="p-6 text-center bg-card border-border hover:shadow-[var(--shadow-glow)] transition-all duration-300">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-3xl font-bold text-foreground mb-2">20+</h3>
              <p className="text-muted-foreground">Countries Reached</p>
            </Card>
          </div>
        </section>

        {/* Team Section */}
        <section className="mb-20 animate-fade-in">
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, index) => (
              <Card
                key={index}
                className="p-6 bg-card border-border hover:shadow-[var(--shadow-glow)] transition-all duration-300 hover:scale-105 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full aspect-square object-cover rounded-xl mb-4"
                  loading="lazy"
                />
                <h3 className="text-xl font-bold text-foreground mb-2">
                  {member.name}
                </h3>
                <p className="text-sm text-primary font-medium mb-3">
                  {member.role}
                </p>
                <p className="text-sm text-muted-foreground">
                  {member.bio}
                </p>
              </Card>
            ))}
          </div>
        </section>

        {/* Timeline Section */}
        <section className="mb-20 animate-fade-in">
          <h2 className="text-4xl font-bold mb-12 text-center text-foreground">
            Our Journey
          </h2>
          <div className="max-w-4xl mx-auto space-y-8">
            {timeline.map((milestone, index) => (
              <div
                key={index}
                className="flex gap-6 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex flex-col items-center">
                  <div className="w-16 h-16 rounded-full bg-gradient-to-r from-primary to-accent flex items-center justify-center text-primary-foreground font-bold flex-shrink-0">
                    {milestone.year}
                  </div>
                  {index !== timeline.length - 1 && (
                    <div className="w-1 h-full bg-gradient-to-b from-primary to-accent mt-2" />
                  )}
                </div>
                <Card className="flex-1 p-6 bg-card border-border mb-4">
                  <h3 className="text-xl font-bold text-foreground mb-2">
                    {milestone.title}
                  </h3>
                  <p className="text-muted-foreground">{milestone.description}</p>
                </Card>
              </div>
            ))}
          </div>
        </section>

        {/* Behind the Scenes Image */}
        <section className="animate-fade-in">
          <h2 className="text-4xl font-bold mb-8 text-center text-foreground">
            Behind the Magic
          </h2>
          <div className="relative rounded-3xl overflow-hidden shadow-2xl max-w-4xl mx-auto">
            <img
              src={behindScenes}
              alt="Behind the Scenes"
              className="w-full h-auto"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent flex items-end p-8">
              <p className="text-foreground text-lg">
                Our dedicated crew working hard to create unforgettable moments
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default About;
