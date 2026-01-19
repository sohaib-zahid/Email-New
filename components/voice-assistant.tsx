"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react"

interface VoiceAssistantProps {
  emailCount?: number
  criticalCount?: number
  onCommand?: (command: string) => void
}

export function VoiceAssistant({ emailCount = 12, criticalCount = 3, onCommand }: VoiceAssistantProps) {
  const [isActive, setIsActive] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [showGreeting, setShowGreeting] = useState(false)

  const speak = (text: string) => {
    if (isMuted || !("speechSynthesis" in window)) return
    
    setIsSpeaking(true)
    const utterance = new SpeechSynthesisUtterance(text)
    utterance.rate = 1.1
    utterance.pitch = 1
    utterance.volume = 0.9
    
    utterance.onend = () => {
      setIsSpeaking(false)
    }
    
    window.speechSynthesis.speak(utterance)
  }

  const announceStatus = () => {
    const greeting = getGreeting()
    const announcement = `${greeting}. You have ${emailCount} new emails. ${criticalCount > 0 ? `${criticalCount} require immediate attention.` : "All clear!"}`
    speak(announcement)
  }

  const getGreeting = () => {
    const hour = new Date().getHours()
    if (hour < 12) return "Good morning"
    if (hour < 18) return "Good afternoon"
    return "Good evening"
  }

  const startListening = () => {
    if (!("webkitSpeechRecognition" in window) && !("SpeechRecognition" in window)) {
      console.log("[v0] Speech recognition not supported")
      return
    }

    const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
    const recognition = new SpeechRecognition()
    
    recognition.continuous = false
    recognition.interimResults = true
    recognition.lang = "en-US"

    recognition.onstart = () => {
      setIsActive(true)
      console.log("[v0] Voice recognition started")
    }

    recognition.onresult = (event: any) => {
      const transcript = Array.from(event.results)
        .map((result: any) => result[0])
        .map((result: any) => result.transcript)
        .join("")
      
      setTranscript(transcript)
      console.log("[v0] Transcript:", transcript)
    }

    recognition.onend = () => {
      setIsActive(false)
      if (transcript) {
        processCommand(transcript)
        setTranscript("")
      }
    }

    recognition.onerror = (event: any) => {
      console.log("[v0] Speech recognition error:", event.error)
      setIsActive(false)
    }

    recognition.start()
  }

  const processCommand = (command: string) => {
    const lowerCommand = command.toLowerCase()
    console.log("[v0] Processing voice command:", lowerCommand)
    
    // Status queries
    if (lowerCommand.includes("status") || lowerCommand.includes("update")) {
      announceStatus()
      return
    }

    // Search commands
    if (lowerCommand.includes("find") || lowerCommand.includes("search")) {
      const searchTerm = command.replace(/find|search|for|me/gi, "").trim()
      speak(`Searching for ${searchTerm}`)
      onCommand?.(`search:${searchTerm}`)
      return
    }

    // Navigation commands
    if (lowerCommand.includes("inbox")) {
      speak("Opening inbox")
      onCommand?.("navigate:inbox")
    } else if (lowerCommand.includes("compose") || lowerCommand.includes("new email")) {
      speak("Opening composer")
      onCommand?.("navigate:compose")
    } else if (lowerCommand.includes("starred")) {
      speak("Opening starred emails")
      onCommand?.("navigate:starred")
    } else if (lowerCommand.includes("sent")) {
      speak("Opening sent emails")
      onCommand?.("navigate:sent")
    } else if (lowerCommand.includes("draft")) {
      speak("Opening drafts")
      onCommand?.("navigate:drafts")
    }
    
    // AI copilot
    else if (lowerCommand.includes("copilot") || lowerCommand.includes("assistant")) {
      speak("Activating AI copilot")
      onCommand?.("open:copilot")
    }
    
    // Unknown command
    else {
      speak("I didn't understand that command. Try saying 'status', 'find emails about marketing', or 'open inbox'")
    }
  }

  useEffect(() => {
    // Auto-announce on mount after delay
    const timer = setTimeout(() => {
      setShowGreeting(true)
      if (!isMuted) {
        announceStatus()
      }
    }, 1000)

    return () => clearTimeout(timer)
  }, [])

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50">
      <div
        className={cn(
          "flex items-center gap-3 px-4 py-2.5 rounded-full backdrop-blur-2xl border shadow-2xl transition-all duration-500",
          isActive
            ? "bg-gradient-to-r from-purple-500/90 via-pink-500/90 to-orange-500/90 border-white/30 scale-105"
            : "bg-black/60 border-white/10 hover:bg-black/70"
        )}
      >
        {/* Voice button */}
        <Button
          size="icon"
          onClick={isActive ? () => {} : startListening}
          className={cn(
            "h-9 w-9 rounded-full transition-all",
            isActive
              ? "bg-white/20 hover:bg-white/30 animate-pulse"
              : "bg-white/10 hover:bg-white/20"
          )}
        >
          {isActive ? <Mic className="h-4 w-4 text-white" /> : <Mic className="h-4 w-4 text-white/70" />}
        </Button>

        {/* Status text */}
        <div className="flex flex-col min-w-0">
          {isActive ? (
            <span className="text-sm font-medium text-white">Listening...</span>
          ) : isSpeaking ? (
            <span className="text-sm font-medium text-white">Speaking...</span>
          ) : (
            <>
              <span className="text-xs font-medium text-white/90">
                {emailCount} new • {criticalCount} critical
              </span>
              <span className="text-[10px] text-white/60">Press to speak</span>
            </>
          )}
          {transcript && (
            <span className="text-xs text-white/80 truncate max-w-[200px]">{transcript}</span>
          )}
        </div>

        {/* Mute button */}
        <Button
          size="icon"
          onClick={() => setIsMuted(!isMuted)}
          className="h-8 w-8 rounded-full bg-white/10 hover:bg-white/20"
        >
          {isMuted ? (
            <VolumeX className="h-4 w-4 text-white/70" />
          ) : (
            <Volume2 className="h-4 w-4 text-white/70" />
          )}
        </Button>
      </div>
    </div>
  )
}
