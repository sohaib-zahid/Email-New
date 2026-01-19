"use client"

import type React from "react"

import { useEffect } from "react"
import type { AnimationMode } from "@/components/email-app"

interface KeyboardShortcutsProviderProps {
  children: React.ReactNode
  onNavigate: (view: string) => void
  onChangeMode: (mode: AnimationMode) => void
  onToggleSidebar: () => void
  onOpenCopilot?: () => void
  onVoiceCommand?: () => void
}

export function KeyboardShortcutsProvider({
  children,
  onNavigate,
  onChangeMode,
  onToggleSidebar,
  onOpenCopilot,
  onVoiceCommand,
}: KeyboardShortcutsProviderProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Cmd/Ctrl + key combinations
      if ((e.metaKey || e.ctrlKey) && !e.shiftKey) {
        switch (e.key.toLowerCase()) {
          case "k":
            e.preventDefault()
            onNavigate("search")
            break
          case "n":
            e.preventDefault()
            onNavigate("compose")
            break
          case "b":
            e.preventDefault()
            onToggleSidebar()
            break
          case "a":
            e.preventDefault()
            onOpenCopilot?.()
            break
          case "v":
            e.preventDefault()
            onVoiceCommand?.()
            break
          case "j": // Jump to next email
            e.preventDefault()
            console.log("[v0] Next email")
            break
          case "k": // Jump to previous email
            e.preventDefault()
            console.log("[v0] Previous email")
            break
          case "e":
            e.preventDefault()
            console.log("[v0] Archive")
            break
          case "s":
            e.preventDefault()
            console.log("[v0] Star/Unstar")
            break
          case "r":
            e.preventDefault()
            console.log("[v0] Reply")
            break
          case "f":
            e.preventDefault()
            console.log("[v0] Forward")
            break
          case "1":
            e.preventDefault()
            onChangeMode("analyze")
            break
          case "2":
            e.preventDefault()
            onChangeMode("think")
            break
          case "3":
            e.preventDefault()
            onChangeMode("connect")
            break
          case "4":
            e.preventDefault()
            onChangeMode("intense")
            break
          case "5":
            e.preventDefault()
            onChangeMode("deep")
            break
          case "6":
            e.preventDefault()
            onChangeMode("transfer")
            break
        }
      }

      // Cmd/Ctrl + Shift combinations (advanced)
      if ((e.metaKey || e.ctrlKey) && e.shiftKey) {
        switch (e.key.toLowerCase()) {
          case "a":
            e.preventDefault()
            console.log("[v0] Select all")
            break
          case "u":
            e.preventDefault()
            console.log("[v0] Mark unread")
            break
          case "i":
            e.preventDefault()
            console.log("[v0] Mark important")
            break
          case "d":
            e.preventDefault()
            console.log("[v0] Delete")
            break
          case "m":
            e.preventDefault()
            console.log("[v0] Move to folder")
            break
          case "l":
            e.preventDefault()
            console.log("[v0] Add label")
            break
        }
      }

      // Single key shortcuts (without modifier)
      if (!e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey) {
        // Only if not typing in input
        if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
          return
        }

        switch (e.key.toLowerCase()) {
          case "g":
            // Wait for next key
            setTimeout(() => {
              document.addEventListener(
                "keydown",
                (nextE) => {
                  switch (nextE.key.toLowerCase()) {
                    case "i":
                      onNavigate("inbox")
                      break
                    case "s":
                      onNavigate("starred")
                      break
                    case "t":
                      onNavigate("sent")
                      break
                    case "d":
                      onNavigate("drafts")
                      break
                    case "a":
                      onNavigate("ai-agents")
                      break
                  }
                },
                { once: true },
              )
            }, 0)
            break
          case "c":
            onNavigate("compose")
            break
          case "/":
            e.preventDefault()
            onNavigate("search")
            break
        }
      }
    }

    window.addEventListener("keydown", handleKeyDown)
    return () => window.removeEventListener("keydown", handleKeyDown)
  }, [onNavigate, onChangeMode, onToggleSidebar])

  return <>{children}</>
}
