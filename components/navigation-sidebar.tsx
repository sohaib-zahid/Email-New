"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Home,
  Search,
  User,
  Rocket,
  Globe,
  Mail,
  Zap,
  FileSignature,
  Share2,
  Bot,
  ChevronRight,
  ChevronDown,
  ChevronLeft,
  PanelLeftClose,
  PanelLeft,
} from "lucide-react"
import { useState } from "react"

interface NavigationSidebarProps {
  currentView?: string
  onViewChange?: (view: string) => void
  isCollapsed?: boolean
  onToggleCollapse?: () => void
}

export function NavigationSidebar({ currentView, onViewChange, isCollapsed = false, onToggleCollapse }: NavigationSidebarProps) {
  const [aiToolsExpanded, setAiToolsExpanded] = useState(false)

  const setIsCollapsed = onToggleCollapse; // Declare the setIsCollapsed variable

  const mainNavItems = [
    { id: "home", label: "Home", icon: Home, badge: { type: "dot", color: "bg-red-500" } },
    { id: "search", label: "Search", icon: Search, hasArrow: true },
    { id: "profile", label: "Profile", icon: User },
  ]

  const toolsItems = [
    { id: "campaigns", label: "Campaigns", icon: Rocket, badge: { type: "text", text: "new", color: "bg-red-500" } },
    { id: "websites", label: "Website(s)...", icon: Globe, badge: { type: "text", text: "live", color: "bg-green-500" } },
    { id: "email", label: "Email", icon: Mail, badge: { type: "number", number: 3, color: "bg-red-500" } },
    { id: "emailx", label: "EmailX", icon: Zap, badge: { type: "text", text: "new", color: "bg-red-500" } },
    { id: "signature", label: "Email Signature", icon: FileSignature },
    { id: "social", label: "Social Media", icon: Share2 },
  ]

  return (
    <div
      className={cn(
        "relative h-full glass-float rounded-none overflow-hidden transition-all duration-300",
        isCollapsed ? "w-16" : "w-64"
      )}
    >
      {/* Glass background */}
      <div className="absolute inset-0 bg-black/60 backdrop-blur-2xl border border-white/10" />

      <div className="relative z-10 flex flex-col h-full">
        {/* Collapse Toggle Button */}
        <div className="flex items-center justify-between p-3 border-b border-white/10">
          {!isCollapsed && <span className="text-sm font-semibold text-white">Navigation</span>}
          <Button
            variant="ghost"
            size="icon"
            onClick={onToggleCollapse}
            className="h-8 w-8 hover:bg-white/10 text-white ml-auto"
          >
            {isCollapsed ? <PanelLeft className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </Button>
        </div>

        <ScrollArea className="flex-1 p-3">
          {/* Main Navigation */}
          <div className="space-y-1 mb-6">
            {mainNavItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onViewChange?.(item.id)}
                className={cn(
                  "w-full h-11 text-white hover:bg-white/10 relative rounded-none",
                  currentView === item.id && "bg-white/10",
                  isCollapsed ? "justify-center px-0" : "justify-start px-3"
                )}
                title={isCollapsed ? item.label : undefined}
              >
                <item.icon className={cn("h-5 w-5", !isCollapsed && "mr-3")} strokeWidth={2} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left font-normal text-base">{item.label}</span>
                    {item.badge?.type === "dot" && (
                      <div className={cn("w-2 h-2 rounded-full", item.badge.color)} />
                    )}
                    {item.hasArrow && <ChevronRight className="h-4 w-4 text-white/50" />}
                  </>
                )}
              </Button>
            ))}
          </div>

          {/* Main Tools Section */}
          {!isCollapsed && (
            <div>
              <h2 className="text-xs font-semibold text-white/50 mb-2 px-2 uppercase tracking-wider">Main Tools</h2>
              <div className="space-y-1">
                {toolsItems.map((item) => (
                  <Button
                    key={item.id}
                    variant="ghost"
                    onClick={() => onViewChange?.(item.id)}
                    className={cn(
                      "w-full justify-start h-11 text-white hover:bg-white/10 relative rounded-none px-3",
                      currentView === item.id && "bg-white/10"
                    )}
                  >
                    <item.icon className="h-5 w-5 mr-3" strokeWidth={2} />
                    <span className="flex-1 text-left font-normal text-base">{item.label}</span>
                    {item.badge?.type === "text" && (
                      <Badge
                        className={cn(
                          "text-white border-0 px-2 py-0.5 h-5 text-xs font-medium rounded-md",
                          item.badge.color
                        )}
                      >
                        {item.badge.text}
                      </Badge>
                    )}
                    {item.badge?.type === "number" && (
                      <Badge
                        className={cn(
                          "text-white border-0 w-6 h-6 flex items-center justify-center rounded-full text-xs font-medium",
                          item.badge.color
                        )}
                      >
                        {item.badge.number}
                      </Badge>
                    )}
                  </Button>
                ))}

                {/* AI Tools Dropdown */}
                <Button
                  variant="ghost"
                  onClick={() => setAiToolsExpanded(!aiToolsExpanded)}
                  className="w-full justify-start h-11 text-white hover:bg-white/10 rounded-none px-3"
                >
                  <Bot className="h-5 w-5 mr-3" strokeWidth={2} />
                  <span className="flex-1 text-left font-normal text-base">AI Tools</span>
                  {aiToolsExpanded ? (
                    <ChevronDown className="h-4 w-4 text-white/50" />
                  ) : (
                    <ChevronRight className="h-4 w-4 text-white/50" />
                  )}
                </Button>

                {aiToolsExpanded && (
                  <div className="pl-8 space-y-1">
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-9 text-white/80 hover:bg-white/10 text-sm rounded-lg"
                    >
                      AI Copilot
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-9 text-white/80 hover:bg-white/10 text-sm rounded-lg"
                    >
                      AI Agents
                    </Button>
                    <Button
                      variant="ghost"
                      className="w-full justify-start h-9 text-white/80 hover:bg-white/10 text-sm rounded-lg"
                    >
                      AI Assistant
                    </Button>
                  </div>
                )}
              </div>
            </div>
          )}

          {/* Collapsed Icon-Only Tools */}
          {isCollapsed && (
            <div className="space-y-1">
              {toolsItems.map((item) => (
                <Button
                  key={item.id}
                  variant="ghost"
                  onClick={() => onViewChange?.(item.id)}
                  className={cn(
                    "w-full justify-center h-11 text-white hover:bg-white/10 relative rounded-none px-0",
                    currentView === item.id && "bg-white/10"
                  )}
                  title={item.label}
                >
                  <item.icon className="h-5 w-5" strokeWidth={2} />
                  {item.badge && (
                    <div className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
                  )}
                </Button>
              ))}
            </div>
          )}
        </ScrollArea>
      </div>
    </div>
  )
}
