import { useState } from "react";
import { Search } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import VideoCard from "@/components/VideoCard";
import prankThumb1 from "@/assets/prank-thumb-1.jpg";
import prankThumb2 from "@/assets/prank-thumb-2.jpg";
import prankThumb3 from "@/assets/prank-thumb-3.jpg";
import behindScenes from "@/assets/behind-scenes.jpg";

const Pranks = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [year, setYear] = useState("all");

  const allPranks = [
    {
      thumbnail: prankThumb1,
      title: "Epic Office Prank Gone Wrong",
      prankster: "Mike Johnson",
      duration: "8:45",
      year: "2024",
      views: "2.5M",
      tvShow: "Prank Masters",
      description: "The ultimate office prank that had everyone in stitches!",
      category: "tv",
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
      category: "youtube",
    },
    {
      thumbnail: prankThumb3,
      title: "Hidden Camera Mall Prank",
      prankster: "Tom Anderson",
      duration: "6:15",
      year: "2023",
      views: "3.2M",
      tvShow: "Just For Laughs",
      description: "Classic hidden camera prank in the mall!",
      category: "tv",
    },
    {
      thumbnail: behindScenes,
      title: "Behind the Scenes: Epic Setup",
      prankster: "PrankHub Team",
      duration: "15:20",
      year: "2024",
      views: "1.8M",
      description: "See how we set up our most elaborate prank!",
      category: "youtube",
    },
    {
      thumbnail: prankThumb1,
      title: "Classic Office Pranks Compilation",
      prankster: "Jim Halpert",
      duration: "20:45",
      year: "2022",
      views: "8.5M",
      tvShow: "The Office Pranks",
      description: "The best office pranks from the archives!",
      category: "old",
    },
    {
      thumbnail: prankThumb2,
      title: "New Year's Eve Surprise Prank",
      prankster: "Lisa Chen",
      duration: "9:30",
      year: "2024",
      views: "4.2M",
      description: "Epic New Year's celebration prank!",
      category: "new",
    },
  ];

  const filteredPranks = allPranks.filter((prank) => {
    const matchesSearch =
      prank.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prank.prankster.toLowerCase().includes(searchQuery.toLowerCase()) ||
      prank.description?.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesCategory = category === "all" || prank.category === category;
    const matchesYear = year === "all" || prank.year === year;

    return matchesSearch && matchesCategory && matchesYear;
  });

  return (
    <div className="min-h-screen pt-24 pb-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h1 className="text-5xl font-bold mb-4 text-foreground">
            Discover Amazing Pranks
          </h1>
          <p className="text-lg text-muted-foreground">
            Filter and search through our collection of hilarious pranks
          </p>
        </div>

        {/* Filters */}
        <div className="bg-card p-6 rounded-2xl border border-border shadow-lg mb-8 animate-fade-in">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Search */}
            <div className="md:col-span-2 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                type="text"
                placeholder="Search pranks..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>

            {/* Category Filter */}
            <Select value={category} onValueChange={setCategory}>
              <SelectTrigger>
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Categories</SelectItem>
                <SelectItem value="tv">TV Shows</SelectItem>
                <SelectItem value="youtube">YouTube</SelectItem>
                <SelectItem value="new">New</SelectItem>
                <SelectItem value="old">Classic</SelectItem>
              </SelectContent>
            </Select>

            {/* Year Filter */}
            <Select value={year} onValueChange={setYear}>
              <SelectTrigger>
                <SelectValue placeholder="Year" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Years</SelectItem>
                <SelectItem value="2024">2024</SelectItem>
                <SelectItem value="2023">2023</SelectItem>
                <SelectItem value="2022">2022</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Results Count */}
        <div className="mb-6 animate-fade-in">
          <p className="text-muted-foreground">
            Showing <span className="font-semibold text-foreground">{filteredPranks.length}</span>{" "}
            pranks
          </p>
        </div>

        {/* Video Grid */}
        {filteredPranks.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPranks.map((prank, index) => (
              <div key={index} style={{ animationDelay: `${index * 50}ms` }}>
                <VideoCard {...prank} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 animate-fade-in">
            <p className="text-lg text-muted-foreground mb-4">
              No pranks found matching your filters
            </p>
            <Button
              variant="outline"
              onClick={() => {
                setSearchQuery("");
                setCategory("all");
                setYear("all");
              }}
            >
              Clear Filters
            </Button>
          </div>
        )}

        {/* Load More */}
        {filteredPranks.length > 0 && (
          <div className="text-center mt-12 animate-fade-in">
            <Button variant="hero" size="lg">
              Load More Pranks
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Pranks;
