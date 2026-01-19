"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import type { AnimationMode } from "@/components/email-app"
import { cn } from "@/lib/utils"
import {
  Sparkles,
  Zap,
  Target,
  Shield,
  Clock,
  MessageSquare,
  TrendingUp,
  FileSearch,
  Users,
  CalendarCheck,
} from "lucide-react"

interface AIAgent {
  id: string
  name: string
  description: string
  features: string[]
  icon: any
  mode: AnimationMode
  active: boolean
  color: string
}

interface AIAgentsPanelProps {
  currentMode: AnimationMode
}

export function AIAgentsPanel({ currentMode }: AIAgentsPanelProps) {
  const [agents, setAgents] = useState<AIAgent[]>([
    {
      id: "smart-reply",
      name: "Smart Reply",
      description: "Generate contextual responses in seconds with AI-powered suggestions",
      features: ["One-click replies", "Tone adjustment", "Multi-language support"],
      icon: MessageSquare,
      mode: "analyze",
      active: true,
      color: "from-blue-500/20 to-cyan-500/20",
    },
    {
      id: "priority-inbox",
      name: "Priority Inbox",
      description: "Automatically categorize and prioritize emails based on importance",
      features: ["Smart sorting", "VIP detection", "Urgency scoring"],
      icon: Target,
      mode: "think",
      active: true,
      color: "from-purple-500/20 to-pink-500/20",
    },
    {
      id: "summarizer",
      name: "Email Summarizer",
      description: "Get instant summaries of long email threads and conversations",
      features: ["Quick digests", "Key points extraction", "Action items"],
      icon: FileSearch,
      mode: "analyze",
      active: true,
      color: "from-green-500/20 to-emerald-500/20",
    },
    {
      id: "spam-guardian",
      name: "Spam Guardian",
      description: "Advanced spam detection with AI-powered threat analysis",
      features: ["Real-time scanning", "Phishing protection", "Auto-blocking"],
      icon: Shield,
      mode: "intense",
      active: true,
      color: "from-red-500/20 to-orange-500/20",
    },
    {
      id: "scheduler",
      name: "Smart Scheduler",
      description: "Extract meeting requests and suggest optimal times automatically",
      features: ["Calendar integration", "Time zone handling", "Conflict resolution"],
      icon: CalendarCheck,
      mode: "connect",
      active: false,
      color: "from-yellow-500/20 to-amber-500/20",
    },
    {
      id: "tone-analyzer",
      name: "Tone Analyzer",
      description: "Analyze email sentiment and suggest tone improvements",
      features: ["Emotion detection", "Professional suggestions", "Cultural awareness"],
      icon: TrendingUp,
      mode: "deep",
      active: true,
      color: "from-indigo-500/20 to-violet-500/20",
    },
    {
      id: "follow-up",
      name: "Follow-up Assistant",
      description: "Track conversations and remind you to follow up at the right time",
      features: ["Smart reminders", "Response tracking", "Engagement metrics"],
      icon: Clock,
      mode: "think",
      active: false,
      color: "from-teal-500/20 to-cyan-500/20",
    },
    {
      id: "contact-enricher",
      name: "Contact Enricher",
      description: "Automatically enrich contact information from email signatures",
      features: ["Profile extraction", "Social links", "Company data"],
      icon: Users,
      mode: "connect",
      active: false,
      color: "from-pink-500/20 to-rose-500/20",
    },
    {
      id: "template-generator",
      name: "Template Generator",
      description: "Create reusable email templates from your best messages",
      features: ["Pattern learning", "Variable insertion", "Quick access"],
      icon: Zap,
      mode: "transfer",
      active: true,
      color: "from-orange-500/20 to-red-500/20",
    },
    {
      id: "assistant-pro",
      name: "Assistant Pro",
      description: "Full-featured AI assistant for complete email management",
      features: ["Natural language commands", "Workflow automation", "Smart predictions"],
      icon: Sparkles,
      mode: "deep",
      active: true,
      color: "from-fuchsia-500/20 to-purple-500/20",
    },
  ])

  const toggleAgent = (id: string) => {
    setAgents(agents.map((agent) => (agent.id === id ? { ...agent, active: !agent.active } : agent)))
  }

  const activeCount = agents.filter((a) => a.active).length

  return (
    <div className="flex-1 h-full relative glass-float">
      {/* Glass background */}
      <div className="absolute inset-0 bg-black/40 backdrop-blur-xl" />

      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-white/10">
          <div className="flex items-center justify-between mb-2">
            <h1 className="text-3xl font-bold text-white">AI Agents</h1>
            <Badge variant="outline" className="bg-white/10 text-white border-white/20">
              {activeCount} Active
            </Badge>
          </div>
          <p className="text-white/70">
            Supercharge your email workflow with intelligent AI agents powered by real AI SDK
          </p>
        </div>

        {/* Agents Grid */}
        <ScrollArea className="flex-1 glass-scrollbar">
          <div className="p-6 grid grid-cols-1 md:grid-cols-2 gap-4">
            {agents.map((agent) => (
              <Card
                key={agent.id}
                className={cn(
                  "bg-gradient-to-br border-white/10 transition-all duration-300",
                  agent.color,
                  agent.active ? "ring-2 ring-white/30" : "opacity-60",
                )}
              >
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-start gap-3">
                      <div className="p-2 rounded-lg bg-white/10">
                        <agent.icon className="h-6 w-6 text-white" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white mb-1">{agent.name}</h3>
                        <Badge variant="outline" className="bg-white/5 text-white/70 border-white/20 text-xs">
                          {agent.mode}
                        </Badge>
                      </div>
                    </div>
                    <Switch checked={agent.active} onCheckedChange={() => toggleAgent(agent.id)} />
                  </div>

                  <p className="text-white/80 text-sm mb-4">{agent.description}</p>

                  <div className="space-y-2">
                    <p className="text-xs font-semibold text-white/60 uppercase tracking-wider">Features</p>
                    <div className="flex flex-wrap gap-2">
                      {agent.features.map((feature) => (
                        <Badge key={feature} variant="secondary" className="bg-white/5 text-white/70 border-0">
                          {feature}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </ScrollArea>

        {/* Footer Actions */}
        <div className="p-6 border-t border-white/10 flex items-center justify-between">
          <div className="text-sm text-white/70">
            Powered by <span className="font-semibold text-white">AI SDK</span> with adaptive learning
          </div>
          <div className="flex gap-2">
            <Button
              variant="outline"
              className="border-white/20 bg-white/5 hover:bg-white/10 text-white"
              onClick={() => setAgents(agents.map((a) => ({ ...a, active: false })))}
            >
              Disable All
            </Button>
            <Button
              className="bg-white/90 hover:bg-white text-black"
              onClick={() => setAgents(agents.map((a) => ({ ...a, active: true })))}
            >
              Enable All
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
