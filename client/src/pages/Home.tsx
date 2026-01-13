import { useState, useMemo } from "react";
import { MOCK_PAPERS, Paper } from "@/lib/types";
import { PaperCard } from "@/components/PaperCard";
import { PaperDetail } from "@/components/PaperDetail";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Plus } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function Home() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedPaper, setSelectedPaper] = useState<Paper | null>(null);
  const [statusFilter, setStatusFilter] = useState<string>("all");
  const [isDetailOpen, setIsDetailOpen] = useState(false);

  const filteredPapers = useMemo(() => {
    return MOCK_PAPERS.filter((paper) => {
      const matchesSearch = 
        paper.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        paper.authors.some(author => author.toLowerCase().includes(searchQuery.toLowerCase())) ||
        paper.tags.some(tag => tag.toLowerCase().includes(searchQuery.toLowerCase()));
      
      const matchesStatus = statusFilter === "all" || paper.readStatus === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [searchQuery, statusFilter]);

  const handlePaperClick = (paper: Paper) => {
    setSelectedPaper(paper);
    setIsDetailOpen(true);
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Header */}
      <header className="border-b border-border sticky top-0 z-10 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 bg-primary"></div>
            <h1 className="text-xl font-bold tracking-tight">PaperTracker</h1>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-xs font-mono text-muted-foreground hidden sm:inline-block">
              {filteredPapers.length} PAPERS
            </span>
            <Button size="sm" className="rounded-none font-mono uppercase text-xs">
              <Plus className="h-3 w-3 mr-2" /> Add Paper
            </Button>
          </div>
        </div>
      </header>

      <div className="container flex-1 py-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Sidebar / Filters */}
        <aside className="lg:col-span-3 space-y-6">
          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">Search</label>
            <div className="relative">
              <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Title, author, or tag..." 
                className="pl-8 rounded-none border-border focus-visible:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">Status</label>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="rounded-none border-border">
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent className="rounded-none">
                <SelectItem value="all">All Papers</SelectItem>
                <SelectItem value="unread">Unread</SelectItem>
                <SelectItem value="reading">Reading</SelectItem>
                <SelectItem value="read">Read</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label className="text-xs font-mono uppercase text-muted-foreground font-semibold">Stats</label>
            <div className="grid grid-cols-2 gap-px bg-border border border-border">
              <div className="bg-background p-3">
                <div className="text-2xl font-bold">{MOCK_PAPERS.length}</div>
                <div className="text-[10px] font-mono uppercase text-muted-foreground">Total</div>
              </div>
              <div className="bg-background p-3">
                <div className="text-2xl font-bold text-green-600">
                  {MOCK_PAPERS.filter(p => p.readStatus === 'read').length}
                </div>
                <div className="text-[10px] font-mono uppercase text-muted-foreground">Read</div>
              </div>
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <main className="lg:col-span-9">
          <div className="space-y-0 border-t border-border">
            {filteredPapers.length > 0 ? (
              filteredPapers.map((paper) => (
                <PaperCard 
                  key={paper.id} 
                  paper={paper} 
                  onClick={() => handlePaperClick(paper)}
                />
              ))
            ) : (
              <div className="py-12 text-center text-muted-foreground font-mono">
                No papers found matching your criteria.
              </div>
            )}
          </div>
        </main>
      </div>

      <PaperDetail 
        paper={selectedPaper} 
        open={isDetailOpen} 
        onOpenChange={setIsDetailOpen} 
      />
    </div>
  );
}
