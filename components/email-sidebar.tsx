"use client"

import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { AnimationMode } from "@/components/email-app"
import type { ShapeType } from "@/types/email"
import { Inbox, Star, Send, FileText, Settings, Search, Sparkles, ChevronLeft, ChevronRight, Bot, Eye, EyeOff } from "lucide-react"
import { useStylePreferences, getGlassClasses } from "@/contexts/style-preferences-context"

interface EmailSidebarProps {
  currentView: string
  onViewChange: (view: any) => void
  isCollapsed: boolean
  onToggleCollapse: () => void
  currentMode: AnimationMode
  onModeChange: (mode: AnimationMode) => void
  currentShape: ShapeType
  onShapeChange: (shape: ShapeType) => void
  onOpenCopilot: () => void
  hideBackground?: boolean
  onToggleBackground?: () => void
}

export function EmailSidebar({
  currentView,
  onViewChange,
  isCollapsed,
  onToggleCollapse,
  currentMode,
  onModeChange,
  onOpenCopilot,
  hideBackground,
  onToggleBackground,
}: EmailSidebarProps) {
  const stylePrefs = useStylePreferences()
  const glassClasses = getGlassClasses(stylePrefs.glassStyle)
  const isLight = stylePrefs.globalTheme === "light"
  
  const menuItems = [
    { id: "inbox", label: "Inbox", icon: Inbox, badge: 12 },
    { id: "starred", label: "Starred", icon: Star },
    { id: "sent", label: "Sent", icon: Send },
    { id: "drafts", label: "Drafts", icon: FileText, badge: 3 },
  ]

  const aiModes: { id: AnimationMode; label: string }[] = [
    { id: "analyze", label: "Analyze" },
    { id: "think", label: "Think" },
    { id: "connect", label: "Connect" },
    { id: "intense", label: "Intense" },
    { id: "deep", label: "Deep" },
    { id: "transfer", label: "Transfer" },
  ]

  return (
    <div className={cn("relative h-full transition-all duration-300 glass-float rounded-none overflow-hidden", isCollapsed ? "w-14" : "w-40")}>
      {/* Glass effect */}
      <div className={cn("absolute inset-0 border", glassClasses)} />

      <div className="relative z-10 flex flex-col h-full">
        {/* Header */}
        <div className={cn("flex flex-col items-center p-2.5 gap-2", isLight ? "border-b border-gray-200" : "border-b border-white/10")}>
          {!isCollapsed && <h1 className={cn("text-sm font-bold text-center", isLight ? "text-gray-900" : "text-white")}>Luminous</h1>}
          <div className="flex items-center gap-1">
            {!isCollapsed && onToggleBackground && (
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={onToggleBackground} 
                className={cn("h-7 w-7 rounded-none", isLight ? "text-gray-900 hover:bg-black/10" : "text-white hover:bg-white/10")}
                title={hideBackground ? "Show animated background" : "Hide animated background"}
              >
                {hideBackground ? <Eye className="h-3.5 w-3.5" /> : <EyeOff className="h-3.5 w-3.5" />}
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onToggleCollapse} className={cn("h-7 w-7 rounded-none", isLight ? "text-gray-900 hover:bg-black/10" : "text-white hover:bg-white/10")}>
              {isCollapsed ? <ChevronRight className="h-3.5 w-3.5" /> : <ChevronLeft className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </div>

        {/* Quick Actions */}
        {!isCollapsed && (
          <div className="p-2 space-y-2">
            <Button
              onClick={onOpenCopilot}
              className="w-full h-9 bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white font-medium shadow-lg rounded-none text-xs px-2"
            >
              <Bot className="h-3.5 w-3.5 mr-1" />
              Copilot
            </Button>
            <Button
              onClick={() => onViewChange("compose")}
              className="w-full h-9 bg-white hover:bg-gray-100 text-black font-medium rounded-none text-xs"
            >
              Compose
            </Button>
            <Button
              onClick={() => onViewChange("ai-agents")}
              variant="outline"
              className="w-full h-9 border-white/30 bg-white/10 hover:bg-white/20 text-white rounded-none text-xs px-2"
            >
              <Sparkles className="h-3.5 w-3.5 mr-1" />
              Agents
            </Button>
          </div>
        )}

        {/* Navigation */}
        <ScrollArea className="flex-1">
          <div className="px-2 py-1.5 space-y-1">
            {menuItems.map((item) => (
              <Button
                key={item.id}
                variant="ghost"
                onClick={() => onViewChange(item.id)}
                className={cn(
                  "w-full h-9 justify-start rounded-none text-xs px-2",
                  isLight ? "text-gray-700 hover:text-gray-900 hover:bg-black/10" : "text-white/80 hover:text-white hover:bg-white/10",
                  currentView === item.id && (isLight ? "bg-black/15 text-gray-900 font-medium" : "bg-white/15 text-white font-medium"),
                  isCollapsed && "justify-center px-0",
                )}
              >
                <item.icon className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
                {!isCollapsed && (
                  <>
                    <span className="flex-1 text-left truncate">{item.label}</span>
                    {item.badge && (
                      <span className="bg-gray-700 text-white text-[10px] px-1.5 py-0.5 rounded-full font-medium min-w-[18px] text-center">{item.badge}</span>
                    )}
                  </>
                )}
              </Button>
            ))}
          </div>

          {!isCollapsed && (
            <>
              {/* AI Modes */}
              <div className={cn("px-2 py-2 mt-1", isLight ? "border-t border-gray-200" : "border-t border-white/10")}>
                <h3 className={cn("text-[10px] font-semibold mb-2 uppercase tracking-wider px-1", isLight ? "text-gray-500" : "text-white/50")}>AI MODES</h3>
                <div className="space-y-1">
                  {aiModes.map((modeItem) => (
                    <Button
                      key={modeItem.id}
                      variant="ghost"
                      onClick={() => onModeChange(modeItem.id)}
                      className={cn(
                        "w-full h-8 justify-start rounded-none text-xs px-2",
                        isLight ? "text-gray-600 hover:text-gray-900 hover:bg-black/10" : "text-white/70 hover:text-white hover:bg-white/10",
                        currentMode === modeItem.id && (isLight ? "bg-gray-200 text-gray-900 font-medium" : "bg-gray-800 text-white font-medium"),
                      )}
                    >
                      {modeItem.label}
                    </Button>
                  ))}
                </div>
              </div>
            </>
          )}
        </ScrollArea>

        {/* Footer Actions */}
        <div className={cn("px-2 py-2 space-y-1", isLight ? "border-t border-gray-200" : "border-t border-white/10")}>
          <Button
            variant="ghost"
            onClick={() => onViewChange("search")}
            className={cn(
              "w-full h-9 justify-start rounded-none text-xs px-2",
              isLight ? "text-gray-700 hover:text-gray-900 hover:bg-black/10" : "text-white/80 hover:text-white hover:bg-white/10",
              currentView === "search" && (isLight ? "bg-black/15 text-gray-900" : "bg-white/15 text-white"),
              isCollapsed && "justify-center px-0",
            )}
          >
            <Search className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
            {!isCollapsed && <span className="truncate">Search</span>}
          </Button>
          <Button
            variant="ghost"
            onClick={() => onViewChange("settings")}
            className={cn(
              "w-full h-9 justify-start rounded-none text-xs px-2",
              isLight ? "text-gray-700 hover:text-gray-900 hover:bg-black/10" : "text-white/80 hover:text-white hover:bg-white/10",
              currentView === "settings" && (isLight ? "bg-black/15 text-gray-900" : "bg-white/15 text-white"),
              isCollapsed && "justify-center px-0",
            )}
          >
            <Settings className={cn("h-4 w-4", !isCollapsed && "mr-2")} />
            {!isCollapsed && <span className="truncate">Settings</span>}
          </Button>
        </div>
      </div>
    </div>
  )
}
