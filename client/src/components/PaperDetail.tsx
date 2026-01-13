import { Paper } from "@/lib/types";
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetDescription, SheetFooter } from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { ExternalLink, Calendar, Users, BookOpen, Tag } from "lucide-react";

interface PaperDetailProps {
  paper: Paper | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function PaperDetail({ paper, open, onOpenChange }: PaperDetailProps) {
  if (!paper) return null;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl p-0 border-l border-border rounded-none bg-background">
        <ScrollArea className="h-full">
          <div className="p-6 space-y-8">
            {/* Header Section */}
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-sm font-mono text-muted-foreground">
                <span className="bg-primary/10 text-primary px-2 py-0.5">{paper.venue}</span>
                <span>{paper.year}</span>
              </div>
              <h2 className="text-3xl font-bold leading-tight tracking-tight">{paper.title}</h2>
              
              <div className="flex flex-wrap gap-2">
                {paper.tags.map((tag) => (
                  <Badge 
                    key={tag} 
                    variant="outline" 
                    className="rounded-none font-mono text-xs border-primary/20 text-primary"
                  >
                    #{tag}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            {/* Authors Section */}
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <Users className="h-4 w-4" /> Authors
              </h3>
              <p className="text-base leading-relaxed">
                {paper.authors.join(", ")}
              </p>
            </div>

            {/* Abstract Section */}
            <div className="space-y-2">
              <h3 className="text-sm font-mono uppercase tracking-wider text-muted-foreground flex items-center gap-2">
                <BookOpen className="h-4 w-4" /> Abstract
              </h3>
              <p className="text-base leading-relaxed font-serif text-muted-foreground">
                {paper.abstract}
              </p>
            </div>

            {/* Notes Section */}
            {paper.notes && (
              <div className="space-y-2 bg-secondary/30 p-4 border-l-2 border-primary">
                <h3 className="text-sm font-mono uppercase tracking-wider text-primary flex items-center gap-2">
                  Notes
                </h3>
                <p className="text-sm leading-relaxed whitespace-pre-wrap">
                  {paper.notes}
                </p>
              </div>
            )}

            {/* Actions */}
            <div className="pt-4">
              {paper.link && (
                <Button 
                  className="w-full rounded-none font-mono uppercase tracking-wider" 
                  onClick={() => window.open(paper.link, '_blank')}
                >
                  <ExternalLink className="mr-2 h-4 w-4" />
                  Read Paper
                </Button>
              )}
            </div>
          </div>
        </ScrollArea>
      </SheetContent>
    </Sheet>
  );
}
