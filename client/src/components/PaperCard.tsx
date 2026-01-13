import { Paper } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ExternalLink, BookOpen, CheckCircle, Circle } from "lucide-react";
import { cn } from "@/lib/utils";

interface PaperCardProps {
  paper: Paper;
  onClick?: () => void;
}

export function PaperCard({ paper, onClick }: PaperCardProps) {
  const statusIcon = {
    unread: <Circle className="h-4 w-4 text-muted-foreground" />,
    reading: <BookOpen className="h-4 w-4 text-primary" />,
    read: <CheckCircle className="h-4 w-4 text-green-600" />,
  };

  const statusLabel = {
    unread: "Unread",
    reading: "Reading",
    read: "Read",
  };

  return (
    <Card 
      className="group relative border-l-4 border-l-transparent hover:border-l-primary transition-all duration-200 cursor-pointer rounded-none border-t-0 border-r-0 border-b border-border shadow-none bg-transparent hover:bg-accent/5"
      onClick={onClick}
    >
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs font-mono text-muted-foreground uppercase tracking-wider">
              <span>{paper.venue}</span>
              <span>•</span>
              <span>{paper.year}</span>
              <span>•</span>
              <span className="flex items-center gap-1">
                {statusIcon[paper.readStatus]}
                {statusLabel[paper.readStatus]}
              </span>
            </div>
            <CardTitle className="text-xl font-bold leading-tight group-hover:text-primary transition-colors">
              {paper.title}
            </CardTitle>
          </div>
        </div>
      </CardHeader>
      <CardContent className="pb-2">
        <p className="text-sm text-muted-foreground line-clamp-2 font-serif leading-relaxed">
          {paper.abstract}
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          {paper.tags.map((tag) => (
            <Badge 
              key={tag} 
              variant="secondary" 
              className="rounded-none font-mono text-xs font-normal bg-secondary hover:bg-secondary-foreground/10 text-secondary-foreground"
            >
              #{tag}
            </Badge>
          ))}
        </div>
      </CardContent>
      <CardFooter className="pt-2 pb-4 text-xs text-muted-foreground font-mono">
        <div className="flex items-center gap-2">
          <span className="font-semibold text-foreground">Authors:</span>
          <span className="truncate max-w-[300px]">{paper.authors.join(", ")}</span>
        </div>
        {paper.link && (
          <Button 
            variant="ghost" 
            size="icon" 
            className="ml-auto h-8 w-8 rounded-none hover:bg-primary hover:text-primary-foreground"
            onClick={(e) => {
              e.stopPropagation();
              window.open(paper.link, '_blank');
            }}
          >
            <ExternalLink className="h-4 w-4" />
          </Button>
        )}
      </CardFooter>
    </Card>
  );
}
