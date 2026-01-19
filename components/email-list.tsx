"use client"

import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Checkbox } from "@/components/ui/checkbox"
import { useStylePreferences } from "@/contexts/style-preferences-context"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { cn } from "@/lib/utils"
import { Star, Archive, Trash2, Tag, Clock, LayoutList, LayoutGrid, Rows3, SlidersHorizontal, ArrowUpDown } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { getGlassClasses } from "@/contexts/style-preferences-context"

type ViewMode = "default" | "compact" | "grid"
type DensityMode = "comfortable" | "cozy" | "compact"
type SortMode = "date" | "sender" | "subject" | "priority"

interface EmailListProps {
  view: string
  selectedEmail: string | null
  onSelectEmail: (id: string) => void
}

const mockEmails = [
  {
    id: "1",
    from: "Sarah Johnson",
    fromEmail: "sarah@company.com",
    subject: "Q4 Marketing Campaign Review",
    preview: "Hi team, I've compiled the results from our Q4 campaign. The engagement rates exceeded...",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    read: false,
    starred: true,
    labels: ["work", "urgent"],
    aiSuggestion: "This requires your immediate attention",
  },
  {
    id: "2",
    from: "Alex Chen",
    fromEmail: "alex@startup.io",
    subject: "Partnership Proposal - Exciting Opportunity",
    preview: "I hope this email finds you well. I'm reaching out to discuss a potential partnership...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2),
    read: false,
    starred: false,
    labels: ["business"],
    aiSuggestion: "High priority - potential partnership",
  },
  {
    id: "3",
    from: "LinkedIn",
    fromEmail: "notifications@linkedin.com",
    subject: "You appeared in 47 searches this week",
    preview: "Your profile is getting noticed! See who viewed your profile and connect with them...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 5),
    read: true,
    starred: false,
    labels: ["social"],
    aiSuggestion: null,
  },
  {
    id: "4",
    from: "Emma Rodriguez",
    fromEmail: "emma@design.co",
    subject: "Design System Updates - Action Required",
    preview: "The new design system is ready for review. Please check the Figma file and provide...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24),
    read: true,
    starred: true,
    labels: ["design", "urgent"],
    aiSuggestion: "Action required by EOD",
  },
  {
    id: "5",
    from: "GitHub",
    fromEmail: "noreply@github.com",
    subject: "[luminous-email] New PR: Feature/ai-integration",
    preview: "mikezhang opened a new pull request #234 in luminous-email/main...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 2),
    read: false,
    starred: false,
    labels: ["dev"],
    aiSuggestion: null,
  },
  {
    id: "6",
    from: "Marcus Lee",
    fromEmail: "marcus@venture.capital",
    subject: "Investment Round Follow-up",
    preview: "Thanks for the pitch last week. Our team is very interested and we'd like to schedule...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 3),
    read: true,
    starred: true,
    labels: ["finance", "important"],
    aiSuggestion: "Schedule meeting within 48 hours",
  },
  {
    id: "7",
    from: "Newsletter",
    fromEmail: "weekly@techdaily.com",
    subject: "This Week in AI: GPT-5 Rumors and More",
    preview: "Your weekly dose of tech news: OpenAI hints at GPT-5, Google announces new AI chip...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 4),
    read: true,
    starred: false,
    labels: ["newsletter"],
    aiSuggestion: null,
  },
  {
    id: "8",
    from: "Jessica Park",
    fromEmail: "jessica@creative.agency",
    subject: "Brand Guidelines Ready for Review",
    preview: "Hi! The brand guidelines document is complete. I've included logo variations, color...",
    timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24 * 5),
    read: false,
    starred: false,
    labels: ["design", "review"],
    aiSuggestion: "Review by Friday",
  },
]

export function EmailList({ view, selectedEmail, onSelectEmail }: EmailListProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([])
  const [hoveredId, setHoveredId] = useState<string | null>(null)
  const [viewMode, setViewMode] = useState<ViewMode>("default")
  const [density, setDensity] = useState<DensityMode>("comfortable")
  const [sortBy, setSortBy] = useState<SortMode>("date")
  const { glassClasses } = useStylePreferences()

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) => (prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]))
  }

  const selectAll = () => {
    setSelectedIds(selectedIds.length === mockEmails.length ? [] : mockEmails.map((e) => e.id))
  }

  return (
    <div className="flex-1 h-full relative glass-float rounded-none overflow-hidden flex-shrink-0">
      {/* Glass background with increased blur */}
      <div className={cn("absolute inset-0 border", glassClasses)} />

      <div className="relative z-10 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className="p-4 border-b border-white/10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-xl font-bold text-white capitalize">{view}</h2>
            <div className="flex items-center gap-2">
              {/* View Mode Toggle */}
              <div className="flex items-center gap-1 bg-white/5 rounded-none p-1">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setViewMode("default")}
                  className={cn(
                    "h-7 w-7 text-white/70 hover:text-white hover:bg-white/10",
                    viewMode === "default" && "bg-white/20 text-white"
                  )}
                  title="Default View"
                >
                  <LayoutList className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setViewMode("compact")}
                  className={cn(
                    "h-7 w-7 text-white/70 hover:text-white hover:bg-white/10",
                    viewMode === "compact" && "bg-white/20 text-white"
                  )}
                  title="Compact View"
                >
                  <Rows3 className="h-4 w-4" />
                </Button>
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={() => setViewMode("grid")}
                  className={cn(
                    "h-7 w-7 text-white/70 hover:text-white hover:bg-white/10",
                    viewMode === "grid" && "bg-white/20 text-white"
                  )}
                  title="Grid View"
                >
                  <LayoutGrid className="h-4 w-4" />
                </Button>
              </div>

              {/* Density Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10" title="Density">
                    <SlidersHorizontal className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-black/90 border-white/20 text-white">
                  <DropdownMenuItem onClick={() => setDensity("comfortable")} className={cn(density === "comfortable" && "bg-white/10")}>
                    Comfortable
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDensity("cozy")} className={cn(density === "cozy" && "bg-white/10")}>
                    Cozy
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setDensity("compact")} className={cn(density === "compact" && "bg-white/10")}>
                    Compact
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              {/* Sort Menu */}
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-white/70 hover:text-white hover:bg-white/10" title="Sort">
                    <ArrowUpDown className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-black/90 border-white/20 text-white">
                  <DropdownMenuItem onClick={() => setSortBy("date")} className={cn(sortBy === "date" && "bg-white/10")}>
                    Date
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("sender")} className={cn(sortBy === "sender" && "bg-white/10")}>
                    Sender
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("subject")} className={cn(sortBy === "subject" && "bg-white/10")}>
                    Subject
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => setSortBy("priority")} className={cn(sortBy === "priority" && "bg-white/10")}>
                    Priority
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>

              <Badge variant="outline" className="bg-white/10 text-white border-white/20">
                {mockEmails.length}
              </Badge>
            </div>
          </div>

          {/* Bulk Actions */}
          {selectedIds.length > 0 && (
            <div className="flex items-center gap-2 p-2 rounded-none bg-white/10 border border-white/20">
              <span className="text-sm text-white/80">{selectedIds.length} selected</span>
              <div className="flex-1" />
              <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/10">
                <Archive className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/10">
                <Trash2 className="h-4 w-4" />
              </Button>
              <Button size="icon" variant="ghost" className="h-8 w-8 text-white hover:bg-white/10">
                <Tag className="h-4 w-4" />
              </Button>
            </div>
          )}
        </div>

        {/* Select All */}
        <div className="px-4 py-2 border-b border-white/10 flex items-center gap-3">
          <Checkbox checked={selectedIds.length === mockEmails.length} onCheckedChange={selectAll} />
          <span className="text-sm text-white/70">Select all</span>
        </div>

        {/* Email List */}
        <ScrollArea className="flex-1 overflow-y-auto">
          <div className={cn(
            viewMode === "grid" ? "grid grid-cols-2 gap-3 p-3" : "divide-y divide-white/10"
          )}>
            {mockEmails.map((email) => (
              <div
                key={email.id}
                className={cn(
                  "cursor-pointer transition-all duration-200 relative group",
                  viewMode === "grid" ? "rounded-none border border-white/10" : "",
                  density === "comfortable" && viewMode !== "grid" && "p-4",
                  density === "cozy" && viewMode !== "grid" && "p-3",
                  density === "compact" && viewMode !== "grid" && "p-2",
                  viewMode === "grid" && "p-3",
                  selectedEmail === email.id && "bg-white/10",
                  !email.read && "bg-white/5",
                  hoveredId === email.id && "bg-white/10",
                )}
                onClick={() => onSelectEmail(email.id)}
                onMouseEnter={() => setHoveredId(email.id)}
                onMouseLeave={() => setHoveredId(null)}
              >
                {/* Compact View */}
                {viewMode === "compact" ? (
                  <div className="flex items-center gap-2">
                    <Checkbox
                      checked={selectedIds.includes(email.id)}
                      onCheckedChange={() => toggleSelect(email.id)}
                      onClick={(e) => e.stopPropagation()}
                      className="flex-shrink-0"
                    />
                    <Star
                      className={cn(
                        "h-3 w-3 flex-shrink-0",
                        email.starred ? "fill-yellow-400 text-yellow-400" : "text-white/40",
                      )}
                    />
                    <span className={cn("text-sm text-white w-32 truncate", !email.read && "font-bold")}>{email.from}</span>
                    <span className={cn("text-sm text-white/90 flex-1 truncate", !email.read && "font-semibold")}>{email.subject}</span>
                    {email.labels.length > 0 && (
                      <div className="flex gap-1 flex-shrink-0">
                        {email.labels.slice(0, 2).map((label) => (
                          <Badge key={label} variant="secondary" className="bg-white/10 text-white/70 text-[10px] px-1.5 py-0 border-0">
                            {label}
                          </Badge>
                        ))}
                      </div>
                    )}
                    <span className="text-xs text-white/60 flex-shrink-0">
                      {formatDistanceToNow(email.timestamp, { addSuffix: true })}
                    </span>
                  </div>
                ) : viewMode === "grid" ? (
                  /* Grid View */
                  <div className="flex flex-col h-full">
                    <div className="flex items-start justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <Checkbox
                          checked={selectedIds.includes(email.id)}
                          onCheckedChange={() => toggleSelect(email.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <Star
                          className={cn(
                            "h-4 w-4",
                            email.starred ? "fill-yellow-400 text-yellow-400" : "text-white/40",
                          )}
                        />
                      </div>
                      <span className="text-xs text-white/60">
                        {formatDistanceToNow(email.timestamp, { addSuffix: true })}
                      </span>
                    </div>
                    <span className={cn("text-sm font-semibold text-white mb-1 line-clamp-1", !email.read && "font-bold")}>{email.from}</span>
                    <p className={cn("text-sm text-white/90 mb-2 line-clamp-2", !email.read && "font-semibold")}>{email.subject}</p>
                    {email.aiSuggestion && (
                      <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30 text-xs mb-2 line-clamp-1">
                        AI: {email.aiSuggestion}
                      </Badge>
                    )}
                    {email.labels.length > 0 && (
                      <div className="mt-auto flex flex-wrap gap-1">
                        {email.labels.slice(0, 2).map((label) => (
                          <Badge key={label} variant="secondary" className="bg-white/10 text-white/70 text-xs border-0">
                            {label}
                          </Badge>
                        ))}
                        {email.labels.length > 2 && (
                          <Badge variant="secondary" className="bg-white/10 text-white/70 text-xs border-0">
                            +{email.labels.length - 2}
                          </Badge>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  /* Default View */
                  <div className="flex items-start gap-3">
                    <Checkbox
                      checked={selectedIds.includes(email.id)}
                      onCheckedChange={() => toggleSelect(email.id)}
                      onClick={(e) => e.stopPropagation()}
                    />

                    <Star
                      className={cn(
                        "h-4 w-4 mt-1 flex-shrink-0",
                        email.starred ? "fill-yellow-400 text-yellow-400" : "text-white/40",
                      )}
                    />

                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-2 mb-1">
                        <span className={cn("font-semibold text-white", !email.read && "font-bold")}>{email.from}</span>
                        <span className="text-xs text-white/60 flex-shrink-0 flex items-center gap-1">
                          {email.aiSuggestion && <Clock className="h-3 w-3" />}
                          {formatDistanceToNow(email.timestamp, { addSuffix: true })}
                        </span>
                      </div>

                      <p className={cn("text-sm text-white/90 mb-1", !email.read && "font-semibold")}>{email.subject}</p>

                      {density !== "compact" && (
                        <p className="text-sm text-white/60 line-clamp-1">{email.preview}</p>
                      )}

                      {email.aiSuggestion && density !== "compact" && (
                        <div className="mt-2 flex items-center gap-2 text-xs text-cyan-400">
                          <Badge variant="outline" className="bg-cyan-500/10 text-cyan-400 border-cyan-500/30">
                            AI: {email.aiSuggestion}
                          </Badge>
                        </div>
                      )}

                      {email.labels.length > 0 && density !== "compact" && (
                        <div className="mt-2 flex flex-wrap gap-1">
                          {email.labels.map((label) => (
                            <Badge key={label} variant="secondary" className="bg-white/10 text-white/70 text-xs border-0">
                              {label}
                            </Badge>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
