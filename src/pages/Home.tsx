import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Play, Users, Video, TrendingUp } from "lucide-react";
import VideoCard from "@/components/VideoCard";
import heroBg from "@/assets/hero-bg.jpg";
import prankThumb1 from "@/assets/prank-thumb-1.jpg";
import prankThumb2 from "@/assets/prank-thumb-2.jpg";
import behindScenes from "@/assets/behind-scenes.jpg";
import banner1 from "@/assets/banner-1.jpg";
import team1 from "@/assets/team-1.jpg";
import team2 from "@/assets/team-2.jpg";

const Home = () => {
  const featuredPranks = [
    {
      thumbnail: prankThumb1,
      title: "Epic Office Prank Gone Wrong",
      prankster: "Mike Johnson",
      duration: "8:45",
      year: "2024",
      views: "2.5M",
      tvShow: "Prank Masters",
      description: "The ultimate office prank that had everyone in stitches!",
    },
    {
      thumbnail: prankThumb2,
      title: "Street Magic Prank Compilation",
      prankster: "Sarah Williams",
      duration: "12:30",
      year: "2024",
      views: "5.1M",
      tvShow: "Street Pranks",
      description: "Unbelievable reactions to street magic pranks!",
    },
    {
      thumbnail: behindScenes,
      title: "Behind the Scenes: Epic Setup",
      prankster: "PrankHub Team",
      duration: "15:20",
      year: "2024",
      views: "1.8M",
      description: "See how we set up our most elaborate prank!",
    },
  ];

  const testimonials = [
    {
      name: "Alex Thompson",
      role: "Regular Viewer",
      content: "Best prank channel ever! I can't stop laughing at these videos.",
      image: team1,
    },
    {
      name: "Emma Davis",
      role: "Comedy Fan",
      content: "The production quality and creativity are next level!",
      image: team2,
    },
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={heroBg}
            alt="Hero Background"
            className="w-full h-full object-cover"
          />
          <div
            className="absolute inset-0"
            style={{ background: "var(--gradient-hero)" }}
          />
        </div>

        <div className="relative z-10 text-center px-4 animate-fade-in-up">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 text-primary-foreground">
            Welcome to the World of Pranks!
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-primary-foreground/90">
            Watch, Laugh, Repeat.
          </p>
          <Link to="/pranks">
            <Button variant="hero" size="lg" className="text-lg">
              <Play className="mr-2 h-5 w-5" />
              Watch Pranks
            </Button>
          </Link>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-card">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 animate-fade-in">
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-primary/10 to-accent/10 border border-primary/20">
              <Video className="h-12 w-12 mx-auto mb-4 text-primary" />
              <h3 className="text-4xl font-bold text-foreground mb-2">100+</h3>
              <p className="text-muted-foreground">Epic Pranks</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-secondary/10 to-primary/10 border border-secondary/20">
              <Users className="h-12 w-12 mx-auto mb-4 text-secondary" />
              <h3 className="text-4xl font-bold text-foreground mb-2">50M+</h3>
              <p className="text-muted-foreground">Total Laughs</p>
            </div>
            <div className="text-center p-6 rounded-lg bg-gradient-to-br from-accent/10 to-secondary/10 border border-accent/20">
              <TrendingUp className="h-12 w-12 mx-auto mb-4 text-accent" />
              <h3 className="text-4xl font-bold text-foreground mb-2">1M+</h3>
              <p className="text-muted-foreground">Monthly Viewers</p>
            </div>
          </div>
        </div>
      </section>

      {/* About Preview */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-3xl mx-auto text-center animate-fade-in">
            <h2 className="text-4xl font-bold mb-6 text-foreground">
              Join Our Prank Community
            </h2>
            <p className="text-lg text-muted-foreground mb-8">
              We're dedicated to bringing you the funniest, most creative pranks from around the
              world. Our team of professional pranksters works tirelessly to create content that
              will make you laugh until your sides hurt.
            </p>
            <Link to="/about">
              <Button variant="outline" size="lg">
                Learn More About Us
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Pranks */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Featured Pranks</h2>
            <p className="text-lg text-muted-foreground">
              Check out our most popular and hilarious pranks
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
            {featuredPranks.map((prank, index) => (
              <div key={index} style={{ animationDelay: `${index * 100}ms` }}>
                <VideoCard {...prank} />
              </div>
            ))}
          </div>

          <div className="text-center">
            <Link to="/pranks">
              <Button variant="hero" size="lg">
                View All Pranks
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* Behind the Scenes */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4 text-foreground">Behind the Scenes</h2>
            <p className="text-lg text-muted-foreground">
              See how we create the magic
            </p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-scale-in">
              <img
                src={behindScenes}
                alt="Behind the Scenes"
                className="w-full h-auto"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent flex items-end p-8">
                <p className="text-foreground text-lg">
                  Our professional crew setting up an elaborate prank
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banner Section */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="relative rounded-2xl overflow-hidden shadow-2xl animate-fade-in">
            <img
              src={banner1}
              alt="Epic Reactions"
              className="w-full h-64 md:h-96 object-cover"
              loading="lazy"
            />
            <div className="absolute inset-0 flex items-center justify-center">
              <h3 className="text-4xl md:text-6xl font-bold text-white drop-shadow-2xl">
                Epic Reactions Caught on Camera!
              </h3>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-12 animate-fade-in">
            <h2 className="text-4xl font-bold mb-4 text-foreground">What People Say</h2>
            <p className="text-lg text-muted-foreground">
              Hear from our amazing community
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card p-8 rounded-2xl border border-border shadow-lg hover:shadow-[var(--shadow-glow)] transition-all duration-300 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex items-center mb-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-16 h-16 rounded-full object-cover mr-4"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-semibold text-foreground">{testimonial.name}</h4>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic">"{testimonial.content}"</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact CTA */}
      <section className="py-20 bg-gradient-to-r from-primary to-accent">
        <div className="container mx-auto px-4 text-center animate-fade-in">
          <h2 className="text-4xl font-bold mb-4 text-primary-foreground">
            Want to Join Our Prank Crew?
          </h2>
          <p className="text-lg text-primary-foreground/90 mb-8">
            Get in touch with us and become part of the action!
          </p>
          <Link to="/contact">
            <Button
              variant="secondary"
              size="lg"
              className="bg-background text-foreground hover:bg-background/90"
            >
              Contact Us
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
