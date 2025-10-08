import { Play, Eye } from "lucide-react";
import { Card } from "@/components/ui/card";

interface VideoCardProps {
  thumbnail: string;
  title: string;
  prankster: string;
  duration: string;
  year: string;
  views: string;
  tvShow?: string;
  description?: string;
}

const VideoCard = ({
  thumbnail,
  title,
  prankster,
  duration,
  year,
  views,
  tvShow,
  description,
}: VideoCardProps) => {
  return (
    <Card className="group overflow-hidden bg-card border-border hover:border-primary transition-all duration-300 animate-fade-in">
      <div className="relative overflow-hidden aspect-video">
        <img
          src={thumbnail}
          alt={title}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background/90 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
          <div className="w-16 h-16 rounded-full bg-primary/90 flex items-center justify-center animate-scale-in">
            <Play className="h-8 w-8 text-primary-foreground ml-1" fill="currentColor" />
          </div>
        </div>
        <div className="absolute top-2 right-2 bg-background/90 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium">
          {duration}
        </div>
      </div>

      <div className="p-4 space-y-3">
        <h3 className="font-semibold text-foreground line-clamp-2 group-hover:text-primary transition-colors">
          {title}
        </h3>

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span className="font-medium">{prankster}</span>
          <span>{year}</span>
        </div>

        {tvShow && (
          <div className="text-xs text-muted-foreground">
            <span className="font-medium">Show:</span> {tvShow}
          </div>
        )}

        {description && (
          <p className="text-sm text-muted-foreground line-clamp-2">{description}</p>
        )}

        <div className="flex items-center gap-1 text-xs text-muted-foreground">
          <Eye className="h-3 w-3" />
          <span>{views} views</span>
        </div>
      </div>
    </Card>
  );
};

export default VideoCard;
