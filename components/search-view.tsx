"use client"

import { useState } from "react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Search, Clock, Star, User, Calendar, Sparkles } from "lucide-react"

interface SearchViewProps {
  onSelectEmail: (id: string) => void
}

export function SearchView({ onSelectEmail }: SearchViewProps) {
  const [query, setQuery] = useState("")
  const [searchResults, setSearchResults] = useState<any[]>([])

  const recentSearches = ["Q4 campaign", "partnership proposals", "design reviews", "meeting notes"]

  const aiSearchSuggestions = [
    "Emails from this week that need a reply",
    "Important unread messages",
    "Emails with attachments from Sarah",
    "Meeting requests for next week",
  ]

  const handleSearch = (searchQuery: string) => {
    setQuery(searchQuery)
    // Simulate search results
    if (searchQuery) {
      setSearchResults([
        {
          id: "1",
          from: "Sarah Johnson",
          subject: "Q4 Marketing Campaign Review",
          preview: "Hi team, I've compiled the results...",
          timestamp: "2 hours ago",
          starred: true,
        },
        {
          id: "2",
          from: "Alex Chen",
          subject: "Partnership Proposal",
          preview: "I hope this email finds you well...",
          timestamp: "1 day ago",
          starred: false,
        },
      ])
    } else {
      setSearchResults([])
    }
  }

  return (
    <div className="flex-1 h-full relative">
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center gap-3 mb-4">
            <Search className="h-6 w-6 text-white" />
            <h1 className="text-3xl font-bold text-white">Search</h1>
          </div>

          {/* Search Input */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-white/40" />
            <Input
              placeholder="Search emails, contacts, or use AI queries..."
              value={query}
              onChange={(e) => handleSearch(e.target.value)}
              className="pl-10 bg-white/10 border-white/20 text-white placeholder:text-white/40 h-12 text-base"
              autoFocus
            />
          </div>
        </div>

        <ScrollArea className="flex-1 glass-scrollbar">
          <div className="p-6 space-y-6">
            {/* AI Search Suggestions */}
            {!query && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Sparkles className="h-4 w-4 text-cyan-400" />
                  <h3 className="text-sm font-semibold text-white">AI Search Suggestions</h3>
                </div>
                <div className="space-y-2">
                  {aiSearchSuggestions.map((suggestion, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      onClick={() => handleSearch(suggestion)}
                      className="w-full justify-start text-left border-white/20 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 hover:from-cyan-500/20 hover:to-blue-500/20 text-white h-auto py-3"
                    >
                      <Sparkles className="h-4 w-4 mr-3 flex-shrink-0 text-cyan-400" />
                      <span>{suggestion}</span>
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Recent Searches */}
            {!query && (
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Clock className="h-4 w-4 text-white/60" />
                  <h3 className="text-sm font-semibold text-white">Recent Searches</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {recentSearches.map((search, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      onClick={() => handleSearch(search)}
                      className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
                    >
                      <Clock className="h-3 w-3 mr-2" />
                      {search}
                    </Button>
                  ))}
                </div>
              </div>
            )}

            {/* Search Filters */}
            {!query && (
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">Quick Filters</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    className="justify-start border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <Star className="h-4 w-4 mr-2 text-yellow-400" />
                    Starred
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <User className="h-4 w-4 mr-2" />
                    From VIPs
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <Calendar className="h-4 w-4 mr-2" />
                    This Week
                  </Button>
                  <Button
                    variant="outline"
                    className="justify-start border-white/20 bg-white/5 hover:bg-white/10 text-white"
                  >
                    <Sparkles className="h-4 w-4 mr-2 text-cyan-400" />
                    AI Priority
                  </Button>
                </div>
              </div>
            )}

            {/* Search Results */}
            {query && searchResults.length > 0 && (
              <div>
                <h3 className="text-sm font-semibold text-white mb-3">
                  Results for "{query}" ({searchResults.length})
                </h3>
                <div className="space-y-2">
                  {searchResults.map((result) => (
                    <div
                      key={result.id}
                      onClick={() => onSelectEmail(result.id)}
                      className="p-4 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-all"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center gap-2">
                          <span className="font-semibold text-white">{result.from}</span>
                          {result.starred && <Star className="h-4 w-4 text-yellow-400 fill-yellow-400" />}
                        </div>
                        <span className="text-xs text-white/60">{result.timestamp}</span>
                      </div>
                      <p className="text-sm text-white/90 font-medium mb-1">{result.subject}</p>
                      <p className="text-sm text-white/60 line-clamp-1">{result.preview}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No Results */}
            {query && searchResults.length === 0 && (
              <div className="text-center py-12">
                <Search className="h-12 w-12 text-white/30 mx-auto mb-4" />
                <p className="text-white/70">No results found for "{query}"</p>
                <p className="text-sm text-white/50 mt-2">Try using different keywords or AI suggestions</p>
              </div>
            )}
          </div>
        </ScrollArea>
      </div>
    </div>
  )
}
