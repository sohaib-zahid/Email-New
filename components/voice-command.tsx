"use client"

import { useState, useEffect } from "react"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Mic, MicOff, Sparkles } from "lucide-react"
import { cn } from "@/lib/utils"

interface VoiceCommandProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  onCommand: (command: string) => void
}

export function VoiceCommand({ open, onOpenChange, onCommand }: VoiceCommandProps) {
  const [isListening, setIsListening] = useState(false)
  const [transcript, setTranscript] = useState("")
  const [recognition, setRecognition] = useState<any>(null)

  useEffect(() => {
    if (typeof window !== "undefined" && ("webkitSpeechRecognition" in window || "SpeechRecognition" in window)) {
      const SpeechRecognition = (window as any).webkitSpeechRecognition || (window as any).SpeechRecognition
      const recognitionInstance = new SpeechRecognition()
      
      recognitionInstance.continuous = false
      recognitionInstance.interimResults = true
      recognitionInstance.lang = "en-US"

      recognitionInstance.onresult = (event: any) => {
        const current = event.resultIndex
        const transcriptText = event.results[current][0].transcript
        setTranscript(transcriptText)
        
        if (event.results[current].isFinal) {
          onCommand(transcriptText)
          setTranscript("")
          setIsListening(false)
        }
      }

      recognitionInstance.onerror = (event: any) => {
        console.error("[v0] Voice recognition error:", event.error)
        setIsListening(false)
      }

      recognitionInstance.onend = () => {
        setIsListening(false)
      }

      setRecognition(recognitionInstance)
    }
  }, [onCommand])

  const startListening = () => {
    if (recognition) {
      setTranscript("")
      setIsListening(true)
      recognition.start()
    }
  }

  const stopListening = () => {
    if (recognition) {
      recognition.stop()
      setIsListening(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-cyan-500" />
            Voice Command
          </DialogTitle>
          <DialogDescription>
            Speak naturally to control your email. Try "compose new email", "go to inbox", or "show starred"
          </DialogDescription>
        </DialogHeader>
        
        <div className="flex flex-col items-center gap-6 py-8">
          <Button
            size="lg"
            onClick={isListening ? stopListening : startListening}
            className={cn(
              "h-24 w-24 rounded-full transition-all",
              isListening 
                ? "bg-red-500 hover:bg-red-600 animate-pulse" 
                : "bg-gradient-to-r from-purple-500 via-pink-500 to-orange-500 hover:from-purple-600 hover:via-pink-600 hover:to-orange-600"
            )}
          >
            {isListening ? <MicOff className="h-10 w-10" /> : <Mic className="h-10 w-10" />}
          </Button>
          
          {isListening && (
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">Listening...</p>
              {transcript && (
                <p className="text-lg font-medium">{transcript}</p>
              )}
            </div>
          )}
          
          {!isListening && !transcript && (
            <p className="text-sm text-muted-foreground text-center">
              Click the microphone to start
            </p>
          )}
        </div>

        <div className="space-y-2 text-xs text-muted-foreground">
          <p className="font-semibold">Example commands:</p>
          <ul className="list-disc list-inside space-y-1">
            <li>"Compose new email"</li>
            <li>"Go to inbox"</li>
            <li>"Show starred emails"</li>
            <li>"Open AI copilot"</li>
            <li>"Search for campaign"</li>
          </ul>
        </div>
      </DialogContent>
    </Dialog>
  )
}
