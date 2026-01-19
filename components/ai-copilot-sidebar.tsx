"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import {
  Sparkles,
  Mic,
  Send,
  ShoppingBag,
  TrendingUp,
  Calendar,
  MessageSquare,
  Zap,
  Mail,
  Clock,
  MapPin,
  Sun,
  Moon,
  Package,
  Star,
  Activity,
  Brain,
  Target,
  Shield,
  FileSearch,
  Users,
  CalendarCheck,
  Palette,
  Bot,
  Paperclip,
  Heart,
  Newspaper,
  BarChart,
  CheckSquare,
  FileText,
  Search,
  Layers,
  Smile,
  User,
  HeartPulse,
  GitBranch,
  Database,
  Tag,
  Plug,
} from "lucide-react"
import { AI_AGENTS } from "@/lib/ai-agents"
import type { AIAgent as ImportedAIAgent } from "@/lib/ai-agents"

interface AICopilotSidebarProps {
  isOpen: boolean
  onClose: () => void
}

interface AIAgent {
  id: string
  name: string
  description: string
  icon: any
  active: boolean
  color: string
}

interface Message {
  id: string
  role: "user" | "assistant"
  content: string
  timestamp: Date
  metadata?: {
    type?: "shopping" | "triage" | "suggestion" | "general"
    products?: any[]
    actions?: any[]
  }
}

export function AICopilotSidebar({ isOpen, onClose }: AICopilotSidebarProps) {
  const [inputValue, setInputValue] = useState("")
  const [isListening, setIsListening] = useState(false)
  const [isDarkMode, setIsDarkMode] = useState(false)
  const [showAgents, setShowAgents] = useState(false)
  const [copilotStyle, setCopilotStyle] = useState<"soft" | "glass">("glass")
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content: "Hey there, I'm your AI copilot. I can help you with emails, triage, compose, and more. What would you like to do?",
      timestamp: new Date(),
      metadata: { type: "general" }
    }
  ])
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedCategory, setSelectedCategory] = useState<"all" | "email" | "automation" | "productivity" | "analysis" | "campaign">("all")
  
  // Map icon strings to components
  const iconMap: Record<string, any> = {
    MessageSquare, Target, FileSearch, Shield, Paperclip, Clock,
    Zap, Heart, Newspaper, TrendingUp, Users, BarChart,
    CalendarCheck, CheckSquare, FileText, Mic, Search, Layers,
    Smile, User, Activity, Brain, HeartPulse,
    GitBranch, Database, Tag, Send, Plug
  }
  
  const [agents, setAgents] = useState<AIAgent[]>(
    AI_AGENTS.map(agent => ({
      ...agent,
      icon: iconMap[agent.icon] || Bot
    }))
  )

  const toggleAgent = (id: string) => {
    setAgents(agents.map((agent) => (agent.id === id ? { ...agent, active: !agent.active } : agent)))
  }

  const activeAgentsCount = agents.filter((a) => a.active).length

  const handleSend = async () => {
    if (!inputValue.trim()) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: inputValue,
      timestamp: new Date()
    }

    setMessages(prev => [...prev, userMessage])
    const command = inputValue
    setInputValue("")
    setIsProcessing(true)

    // Handle /commands
    if (command.startsWith("/")) {
      const cmdText = command.substring(1).toLowerCase()
      let response = ""
      
      if (cmdText.startsWith("drip")) {
        response = "Starting drip campaign builder. What's your campaign goal?"
      } else if (cmdText.startsWith("nurture")) {
        response = "Creating nurture flow. Who's your target audience?"
      } else if (cmdText.startsWith("newsletter")) {
        response = "Newsletter generator activated. What topic would you like to cover?"
      } else if (cmdText.startsWith("segment")) {
        response = "Opening audience segmentation. Define your criteria..."
      } else if (cmdText.startsWith("ab")) {
        response = "A/B test setup ready. What would you like to test?"
      } else if (cmdText.startsWith("analytics")) {
        response = "Loading campaign analytics dashboard..."
      } else if (cmdText.startsWith("workflow")) {
        response = "Workflow builder opened. Create your automation sequence..."
      } else if (cmdText.startsWith("agents")) {
        setShowAgents(true)
        response = "Showing all 28 AI agents. Enable the ones you need!"
      } else {
        response = "Available commands: /drip, /nurture, /newsletter, /segment, /ab, /analytics, /workflow, /agents"
      }
      
      setTimeout(() => {
        setMessages(prev => [...prev, {
          id: (Date.now() + 1).toString(),
          role: "assistant",
          content: response,
          timestamp: new Date(),
          metadata: { type: "general" }
        }])
        setIsProcessing(false)
      }, 800)
      return
    }

    // Regular AI response
    setTimeout(() => {
      const aiResponse: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I understand you'd like help with that. Let me assist you...",
        timestamp: new Date(),
        metadata: { type: "general" }
      }
      setMessages(prev => [...prev, aiResponse])
      setIsProcessing(false)
    }, 1500)
  }

  const toggleListening = () => {
    setIsListening(!isListening)
  }

  if (!isOpen) return null

  return (
    <div className={cn(
      "w-[420px] flex-shrink-0 h-full transition-all duration-500 glass-float",
      isDarkMode ? "dark" : ""
    )}>
      <div className="relative h-full rounded-none overflow-hidden shadow-2xl">
        {/* Dynamic Background matching app style */}
        <div className={cn(
          "absolute inset-0 transition-all duration-1000",
          copilotStyle === "glass"
            ? "bg-black/40"
            : isDarkMode
              ? "bg-gradient-to-br from-gray-900 via-gray-800 to-black"
              : "bg-gradient-to-br from-pink-50/95 via-purple-50/90 to-cyan-50/95"
        )}>
          <div className={cn(
            "absolute inset-0",
            copilotStyle === "glass" ? "backdrop-blur-xl" : "backdrop-blur-[80px]",
            copilotStyle === "glass" ? "" : isDarkMode ? "bg-black/60" : "bg-white/70"
          )} />
          
          {/* Ambient Breathing Orbs */}
          <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-none bg-gradient-to-br from-purple-400/20 to-pink-400/20 blur-3xl animate-pulse" />
          <div className="absolute bottom-1/4 right-1/3 w-72 h-72 rounded-none bg-gradient-to-br from-cyan-400/20 to-blue-400/20 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        </div>

        {/* Content */}
        <div className="relative h-full flex flex-col">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-white/10">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-none bg-gradient-to-br from-purple-500 to-pink-500 flex items-center justify-center shadow-lg">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-white">AI Copilot</h2>
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="bg-white/10 text-white border-white/20 text-xs">
                    {activeAgentsCount} Agents
                  </Badge>
                </div>
              </div>
            </div>
            <div className="flex items-center gap-1">
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setCopilotStyle(copilotStyle === "glass" ? "soft" : "glass")}
                className="rounded-none w-9 h-9 hover:bg-white/10 text-white"
                title="Toggle Style"
              >
                <Palette className="w-4 h-4" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setShowAgents(!showAgents)}
                className="rounded-none w-9 h-9 hover:bg-white/10 text-white"
                title="Manage Agents"
              >
                <Bot className="w-4 h-4" />
              </Button>
            </div>
          </div>

          {/* Listening Mode - Full Takeover */}
          {isListening && (
            <div className="absolute inset-0 z-50 flex items-center justify-center">
              <div className={cn(
                "absolute inset-0 backdrop-blur-2xl",
                isDarkMode ? "bg-black/80" : "bg-white/80"
              )} onClick={toggleListening} />
              
              <div className="relative z-10 flex flex-col items-center gap-8">
                {/* Large 3D Orb with Waveform */}
                <div className="relative">
                  {/* Outer Glow Rings */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-64 h-64 rounded-none bg-gradient-to-br from-blue-500/30 to-purple-500/30 blur-3xl animate-pulse" />
                  </div>
                  <div className="absolute inset-0 flex items-center justify-center animate-ping">
                    <div className="w-48 h-48 rounded-none border-4 border-cyan-400/40" />
                  </div>
                  
                  {/* Main Orb */}
                  <div className="relative w-40 h-40 rounded-none bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-500 shadow-2xl flex items-center justify-center backdrop-blur-sm">
                    <div className="absolute inset-2 rounded-none bg-gradient-to-br from-white/20 to-transparent" />
                    <Activity className="w-16 h-16 text-white animate-pulse" />
                  </div>
                </div>

                <div className="text-center space-y-2">
                  <p className={cn(
                    "text-2xl font-semibold",
                    isDarkMode ? "text-white" : "text-gray-900"
                  )}>Listening...</p>
                  <p className={cn(
                    "text-sm",
                    isDarkMode ? "text-gray-400" : "text-gray-600"
                  )}>Tap anywhere to stop</p>
                </div>

                {/* Quick Action Chips */}
                <div className="flex flex-wrap gap-2 justify-center max-w-xs">
                  {["Shop", "Schedule", "Summarize", "Search"].map((action, i) => (
                    <Button
                      key={i}
                      variant="ghost"
                      className={cn(
                        "w-full justify-start p-4 h-auto rounded-none backdrop-blur-sm shadow-sm transition-all hover:scale-[1.02] hover:shadow-md border",
                        copilotStyle === "glass"
                          ? "bg-white/5 border-white/10 hover:bg-white/10"
                          : isDarkMode
                            ? "bg-white/5 border-white/10 hover:bg-white/10"
                            : "bg-white/60 border-white/50 hover:bg-white/80"
                      )}
                    >
                      {action}
                    </Button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {/* AI Agents Management Panel */}
          {showAgents ? (
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">28 AI Agents</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setShowAgents(false)}
                    className="text-white/70 hover:text-white hover:bg-white/10 h-8"
                  >
                    Back to Chat
                  </Button>
                </div>
                
                <p className="text-sm text-white/70">
                  Specialized AI agents for email, campaigns, productivity, and automation
                </p>

                {/* Category Filter */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {["all", "email", "campaign", "productivity", "analysis", "automation"].map((cat) => (
                    <Button
                      key={cat}
                      size="sm"
                      variant={selectedCategory === cat ? "default" : "ghost"}
                      onClick={() => setSelectedCategory(cat as any)}
                      className={cn(
                        "rounded-none whitespace-nowrap",
                        selectedCategory === cat
                          ? "bg-white text-black hover:bg-gray-200"
                          : "text-white/70 hover:text-white hover:bg-white/10"
                      )}
                    >
                      {cat.charAt(0).toUpperCase() + cat.slice(1)}
                    </Button>
                  ))}
                </div>

                <div className="space-y-3">
                  {agents
                    .filter(agent => selectedCategory === "all" || agent.category === selectedCategory)
                    .map((agent) => (
                    <div
                      key={agent.id}
                      className={cn(
                        "p-4 rounded-none shadow-md backdrop-blur-sm transition-all",
                        copilotStyle === "glass"
                          ? "bg-white/5 border-white/10"
                          : isDarkMode
                            ? "bg-white/5 border-white/10"
                            : "bg-white/80 border-white/50",
                        agent.active && "ring-2 ring-white/30 border"
                      )}
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3 flex-1">
                          <div className={cn(
                            "w-10 h-10 rounded-none bg-gradient-to-br flex items-center justify-center shadow-lg flex-shrink-0",
                            agent.color
                          )}>
                            <agent.icon className="w-5 h-5 text-white" />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-semibold text-white mb-1">{agent.name}</h4>
                            <p className="text-xs text-white/70">{agent.description}</p>
                          </div>
                        </div>
                        <Switch
                          checked={agent.active}
                          onCheckedChange={() => toggleAgent(agent.id)}
                          className="flex-shrink-0"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="pt-4 border-t border-white/10">
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      onClick={() => setAgents(agents.map((a) => ({ ...a, active: false })))}
                      className="flex-1 border-white/20 bg-white/5 hover:bg-white/10 text-white"
                    >
                      Disable All
                    </Button>
                    <Button
                      onClick={() => setAgents(agents.map((a) => ({ ...a, active: true })))}
                      className="flex-1 bg-white/90 hover:bg-white text-black"
                    >
                      Enable All
                    </Button>
                  </div>
                </div>
              </div>
            </ScrollArea>
          ) : (
            /* Chat Area */
            <ScrollArea className="flex-1 p-6">
              <div className="space-y-6">
                {/* Greeting Card */}
                <div className={cn(
                  "p-6 rounded-none shadow-lg border backdrop-blur-sm transition-all",
                  copilotStyle === "glass"
                    ? "bg-white/5 border-white/10"
                    : isDarkMode
                      ? "bg-white/5 border-white/10"
                      : "bg-white/80 border-white/50"
                )}>
                  <div>
                    <h3 className={cn(
                      "text-xl font-semibold",
                      copilotStyle === "glass" ? "text-white" : isDarkMode ? "text-white" : "text-gray-900"
                    )}>Hey there,</h3>
                    <p className={cn(
                      "text-lg",
                      copilotStyle === "glass" ? "text-white/70" : isDarkMode ? "text-gray-400" : "text-gray-600"
                    )}>Welcome back!</p>
                  </div>

                  {/* Quick Action Grid */}
                  <div className="grid grid-cols-2 gap-3 mt-6">
                    {[
                      { icon: Mail, label: "Inbox", gradient: "from-blue-500 to-cyan-500" },
                      { icon: Calendar, label: "Travel", gradient: "from-purple-500 to-pink-500" },
                    ].map((action) => (
                      <Button
                        key={action.label}
                        variant="ghost"
                        className={cn(
                          "h-auto p-4 rounded-none backdrop-blur-sm shadow-md transition-all hover:scale-105 hover:shadow-lg border flex flex-col items-start gap-2",
                          copilotStyle === "glass"
                            ? "bg-white/5 border-white/10 hover:bg-white/10"
                            : isDarkMode
                              ? "bg-white/5 border-white/10 hover:bg-white/10"
                              : "bg-white/60 border-white/50 hover:bg-white/80"
                        )}
                      >
                        <div className={cn("w-10 h-10 rounded-none bg-gradient-to-br flex items-center justify-center", action.gradient)}>
                          <action.icon className="w-5 h-5 text-white" />
                        </div>
                        <span className={cn(
                          "text-sm font-medium",
                          copilotStyle === "glass" ? "text-white" : isDarkMode ? "text-white" : "text-gray-900"
                        )}>{action.label}</span>
                      </Button>
                    ))}
                  </div>
                </div>

                {/* Messages */}
                <div className="space-y-4">
                  {messages.map((message) => (
                    <div
                      key={message.id}
                      className={cn(
                        "flex",
                        message.role === "user" ? "justify-end" : "justify-start"
                      )}
                    >
                      <div
                        className={cn(
                          "max-w-[70%] p-4 rounded-none shadow-md backdrop-blur-sm",
                          message.role === "user"
                            ? "bg-gradient-to-br from-purple-600 to-pink-600 text-white"
                            : copilotStyle === "glass"
                              ? "bg-white/10 text-white border border-white/10"
                              : isDarkMode
                                ? "bg-white/10 text-white border border-white/10"
                                : "bg-white/80 text-gray-900 border border-white/50"
                        )}
                      >
                        <p className="text-sm">{message.content}</p>
                      </div>
                    </div>
                  ))}

                  {isProcessing && (
                    <div className="flex justify-start">
                      <div className="p-4 rounded-none shadow-md backdrop-blur-sm bg-white/10 border border-white/10">
                        <div className="flex gap-1">
                          <div className="w-2 h-2 rounded-none animate-bounce bg-white" style={{ animationDelay: '0ms' }} />
                          <div className="w-2 h-2 rounded-none animate-bounce bg-white" style={{ animationDelay: '150ms' }} />
                          <div className="w-2 h-2 rounded-none animate-bounce bg-white" style={{ animationDelay: '300ms' }} />
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* AI Suggestions */}
                <div className="space-y-3">
                  <p className={cn(
                    "text-xs font-semibold uppercase tracking-wider",
                    copilotStyle === "glass" ? "text-white/60" : isDarkMode ? "text-gray-500" : "text-gray-600"
                  )}>AI Suggestions</p>
                  {[
                    { icon: MessageSquare, text: "Draft a reply to Sarah's campaign email", gradient: "from-blue-500 to-cyan-500" },
                    { icon: Calendar, text: "Schedule Q1 planning meeting", gradient: "from-purple-500 to-pink-500" },
                  ].map((suggestion, i) => (
                    <Button
                      key={i}
                      variant="ghost"
                      className={cn(
                        "w-full justify-start p-4 h-auto rounded-none backdrop-blur-sm shadow-sm transition-all hover:scale-[1.02] hover:shadow-md border",
                        copilotStyle === "glass"
                          ? "bg-white/5 border-white/10 hover:bg-white/10"
                          : isDarkMode
                            ? "bg-white/5 border-white/10 hover:bg-white/10"
                            : "bg-white/60 border-white/50 hover:bg-white/80"
                      )}
                    >
                      <div className={cn("w-8 h-8 rounded-none bg-gradient-to-br flex items-center justify-center mr-3", suggestion.gradient)}>
                        <suggestion.icon className="w-4 h-4 text-white" />
                      </div>
                      <span className={cn(
                        "text-sm",
                        copilotStyle === "glass" ? "text-white" : isDarkMode ? "text-white" : "text-gray-900"
                      )}>{suggestion.text}</span>
                    </Button>
                  ))}
                </div>
              </div>
            </ScrollArea>
          )}

          {/* Input Area - Fixed at Bottom */}
          <div className="p-4 border-t border-white/10">
            <div className="relative rounded-none shadow-lg border backdrop-blur-md transition-all bg-white/5 border-white/10">
              <Input
                placeholder="Ask your AI copilot..."
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && handleSend()}
                className="border-0 bg-transparent focus-visible:ring-0 focus-visible:ring-offset-0 pr-24 pl-4 h-11 rounded-none text-white placeholder:text-white/50"
              />
              <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-1">
                <Button
                  size="icon"
                  variant="ghost"
                  onClick={toggleListening}
                  className={cn(
                    "rounded-none w-8 h-8 transition-all hover:bg-white/10",
                    isListening && "bg-gradient-to-br from-cyan-500 to-purple-500"
                  )}
                >
                  <Mic className={cn("w-4 h-4", isListening ? "text-white" : "text-white/70")} />
                </Button>
                <Button
                  size="icon"
                  onClick={handleSend}
                  disabled={!inputValue.trim()}
                  className="rounded-none w-8 h-8 transition-all bg-gradient-to-br from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                >
                  <Send className="w-4 h-4 text-white" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
