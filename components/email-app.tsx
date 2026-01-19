"use client"

import { useState, useEffect, useRef } from "react"
import { ThinkingAnimation } from "@/components/analyze-animation"
import { AbsorptionAnimation } from "@/components/think-animation"
import { ConnectionAnimation } from "@/components/connect-animation"
import { IntenseAnimation } from "@/components/intense-animation"
import { DeepAnimation } from "@/components/deep-animation"
import { TransferAnimation } from "@/components/transfer-animation"
import type { ShapeType } from "@/types/email"
import { NavigationSidebar } from "@/components/navigation-sidebar"
import { EmailSidebar } from "@/components/email-sidebar"
import { EmailContent } from "@/components/email-content"
import { KeyboardShortcutsProvider } from "@/components/keyboard-shortcuts-provider"
import { AICopilotSidebar } from "@/components/ai-copilot-sidebar"
import { StylePreferencesProvider } from "@/contexts/style-preferences-context"
import { CommandPalette } from "@/components/command-palette"
import { VoiceCommand } from "@/components/voice-command"
import { ShortcutsHelp } from "@/components/shortcuts-help"
import { VoiceAssistant } from "@/components/voice-assistant"

export type AnimationMode = "analyze" | "think" | "connect" | "intense" | "deep" | "transfer"

export function EmailApp() {
  const [mode, setMode] = useState<AnimationMode>("analyze")
  const [shape, setShape] = useState<ShapeType>("circle")
  const [currentView, setCurrentView] = useState<
    "inbox" | "starred" | "sent" | "drafts" | "ai-agents" | "compose" | "settings" | "search"
  >("inbox")
  const [selectedEmail, setSelectedEmail] = useState<string | null>(null)
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isNavCollapsed, setIsNavCollapsed] = useState(false)
  const [blurAmount, setBlurAmount] = useState(80)
  const [isCopilotOpen, setIsCopilotOpen] = useState(false)
  const [hideBackground, setHideBackground] = useState(false)
  const [showVoiceCommand, setShowVoiceCommand] = useState(false)
  const [showShortcutsHelp, setShowShortcutsHelp] = useState(false)
  const audioRef = useRef<HTMLAudioElement | null>(null)

  // Auto-collapse navigation sidebar when copilot opens
  useEffect(() => {
    if (isCopilotOpen) {
      setIsNavCollapsed(true)
    }
  }, [isCopilotOpen])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = 0.5
    }
  }, [])

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0
      audioRef.current.play().catch(() => {
        // Handle autoplay restrictions
      })
    }
  }, [mode])

  useEffect(() => {
    document.documentElement.style.setProperty("--glass-blur", `${blurAmount}px`)
  }, [blurAmount])

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + V for voice command
      if ((e.metaKey || e.ctrlKey) && e.key === "v") {
        e.preventDefault()
        setShowVoiceCommand(true)
      }
      // Cmd/Ctrl + A for AI copilot
      if ((e.metaKey || e.ctrlKey) && e.key === "a") {
        e.preventDefault()
        setIsCopilotOpen(true)
      }
      // ? for shortcuts help
      if (e.key === "?" && !e.metaKey && !e.ctrlKey) {
        const target = e.target as HTMLElement
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault()
          setShowShortcutsHelp(true)
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [])

  const handleVoiceCommand = (command: string) => {
    console.log("[v0] Voice command received:", command)
    const lowerCommand = command.toLowerCase()
    
    // Check for command type prefix
    if (command.startsWith("navigate:")) {
      const view = command.replace("navigate:", "")
      setCurrentView(view as any)
      return
    }
    
    if (command.startsWith("search:")) {
      const searchTerm = command.replace("search:", "")
      console.log("[v0] Searching for:", searchTerm)
      setCurrentView("search")
      return
    }
    
    if (command.startsWith("open:")) {
      if (command.includes("copilot")) {
        setIsCopilotOpen(true)
      }
      return
    }
    
    // Navigation commands
    if (lowerCommand.includes("inbox")) setCurrentView("inbox")
    else if (lowerCommand.includes("starred")) setCurrentView("starred")
    else if (lowerCommand.includes("sent")) setCurrentView("sent")
    else if (lowerCommand.includes("draft")) setCurrentView("drafts")
    else if (lowerCommand.includes("compose") || lowerCommand.includes("new email")) setCurrentView("compose")
    else if (lowerCommand.includes("ai agent")) setCurrentView("ai-agents")
    else if (lowerCommand.includes("copilot")) setIsCopilotOpen(true)
    else if (lowerCommand.includes("search")) setCurrentView("search")
    else if (lowerCommand.includes("settings")) setCurrentView("settings")
    
    setShowVoiceCommand(false)
  }

  return (
    <StylePreferencesProvider>
      <KeyboardShortcutsProvider
        onNavigate={(view) => setCurrentView(view)}
        onChangeMode={(newMode) => setMode(newMode)}
        onToggleSidebar={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
        onOpenCopilot={() => setIsCopilotOpen(true)}
        onVoiceCommand={() => setShowVoiceCommand(true)}
      >
        <div className="relative w-full h-screen overflow-hidden">
          <audio ref={audioRef} src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/animation-menu-SBSEhsCLzhfXdw8sBI16r613N8tkGr.mp3" preload="auto" />

          {/* Animated Background - Full screen */}
          {!hideBackground && (
            <div className="absolute inset-0">
              {mode === "analyze" ? (
                <ThinkingAnimation shape={shape} />
              ) : mode === "think" ? (
                <AbsorptionAnimation shape={shape} />
              ) : mode === "connect" ? (
                <ConnectionAnimation shape={shape} />
              ) : mode === "intense" ? (
                <IntenseAnimation shape={shape} />
              ) : mode === "deep" ? (
                <DeepAnimation shape={shape} />
              ) : (
                <TransferAnimation shape={shape} />
              )}
            </div>
          )}
          
          {/* Solid Background when animation is hidden */}
          {hideBackground && <div className="absolute inset-0 bg-black" />}

          {/* Voice Assistant */}
          <VoiceAssistant
            emailCount={12}
            criticalCount={3}
            onCommand={handleVoiceCommand}
          />

          {/* Floating shortcuts hint */}
          <button
            onClick={() => setShowShortcutsHelp(true)}
            className="absolute bottom-6 right-6 z-50 h-10 w-10 rounded-full bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600 text-white shadow-lg flex items-center justify-center text-xl font-bold transition-transform hover:scale-110"
            title="Keyboard shortcuts (press ?)"
          >
            ?
          </button>

          <div className="relative z-10 flex h-screen gap-6 p-6">
            {/* Navigation Sidebar - Far Left */}
            <NavigationSidebar 
              currentView={currentView} 
              onViewChange={setCurrentView}
              isCollapsed={isNavCollapsed}
              onToggleCollapse={() => setIsNavCollapsed(!isNavCollapsed)}
            />
            
            {/* Email Content - Center */}
            <EmailContent
              currentView={currentView}
              selectedEmail={selectedEmail}
              onSelectEmail={setSelectedEmail}
              onViewChange={setCurrentView}
              currentMode={mode}
              onBlurChange={setBlurAmount}
              currentBlur={blurAmount}
            />
            
            {/* AI Copilot Sidebar - Right of content */}
            <AICopilotSidebar isOpen={isCopilotOpen} onClose={() => setIsCopilotOpen(false)} />
            
            {/* Email Sidebar - Far Right (always visible) */}
            <EmailSidebar
              currentView={currentView}
              onViewChange={setCurrentView}
              isCollapsed={isSidebarCollapsed}
              onToggleCollapse={() => setIsSidebarCollapsed(!isSidebarCollapsed)}
              currentMode={mode}
              onModeChange={setMode}
              currentShape={shape}
              onShapeChange={setShape}
              onOpenCopilot={() => setIsCopilotOpen(!isCopilotOpen)}
              hideBackground={hideBackground}
              onToggleBackground={() => setHideBackground(!hideBackground)}
            />
        </div>

        {/* Command Palette */}
        <CommandPalette
          onNavigate={setCurrentView}
          onOpenCompose={() => setCurrentView("compose")}
          onOpenAI={() => setIsCopilotOpen(true)}
          onStartVoiceCommand={() => setShowVoiceCommand(true)}
        />

        {/* Voice Command */}
        <VoiceCommand
          open={showVoiceCommand}
          onOpenChange={setShowVoiceCommand}
          onCommand={handleVoiceCommand}
        />

        {/* Shortcuts Help */}
        <ShortcutsHelp
          open={showShortcutsHelp}
          onOpenChange={setShowShortcutsHelp}
        />
      </div>
    </KeyboardShortcutsProvider>
    </StylePreferencesProvider>
  )
}
