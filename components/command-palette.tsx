"use client"

import { useEffect, useState } from "react"
import {
  Command,
  CommandDialog,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import {
  Inbox,
  Star,
  Send,
  FileText,
  Settings,
  Search,
  Mail,
  Bot,
  Sparkles,
  Mic,
  Zap,
  Archive,
  Trash2,
  Tag,
} from "lucide-react"

interface CommandPaletteProps {
  onNavigate: (view: string) => void
  onOpenCompose: () => void
  onOpenAI: () => void
  onStartVoiceCommand: () => void
}

export function CommandPalette({ onNavigate, onOpenCompose, onOpenAI, onStartVoiceCommand }: CommandPaletteProps) {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setOpen((open) => !open)
      }
      
      if (e.key === "/" && !e.metaKey && !e.ctrlKey) {
        const target = e.target as HTMLElement
        if (target.tagName !== "INPUT" && target.tagName !== "TEXTAREA") {
          e.preventDefault()
          setOpen(true)
        }
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [])

  const handleSelect = (callback: () => void) => {
    callback()
    setOpen(false)
  }

  return (
    <CommandDialog open={open} onOpenChange={setOpen}>
      <CommandInput placeholder="Type a command or search..." />
      <CommandList>
        <CommandEmpty>No results found.</CommandEmpty>
        
        <CommandGroup heading="Quick Actions">
          <CommandItem onSelect={() => handleSelect(onOpenCompose)}>
            <Mail className="mr-2 h-4 w-4" />
            <span>Compose Email</span>
            <kbd className="ml-auto text-xs text-muted-foreground">C</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(onOpenAI)}>
            <Bot className="mr-2 h-4 w-4" />
            <span>Open AI Copilot</span>
            <kbd className="ml-auto text-xs text-muted-foreground">⌘A</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(onStartVoiceCommand)}>
            <Mic className="mr-2 h-4 w-4" />
            <span>Voice Command</span>
            <kbd className="ml-auto text-xs text-muted-foreground">⌘V</kbd>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Navigation">
          <CommandItem onSelect={() => handleSelect(() => onNavigate("inbox"))}>
            <Inbox className="mr-2 h-4 w-4" />
            <span>Inbox</span>
            <kbd className="ml-auto text-xs text-muted-foreground">G then I</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => onNavigate("starred"))}>
            <Star className="mr-2 h-4 w-4" />
            <span>Starred</span>
            <kbd className="ml-auto text-xs text-muted-foreground">G then S</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => onNavigate("sent"))}>
            <Send className="mr-2 h-4 w-4" />
            <span>Sent</span>
            <kbd className="ml-auto text-xs text-muted-foreground">G then T</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => onNavigate("drafts"))}>
            <FileText className="mr-2 h-4 w-4" />
            <span>Drafts</span>
            <kbd className="ml-auto text-xs text-muted-foreground">G then D</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => onNavigate("ai-agents"))}>
            <Sparkles className="mr-2 h-4 w-4" />
            <span>AI Agents</span>
            <kbd className="ml-auto text-xs text-muted-foreground">G then A</kbd>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Email Actions">
          <CommandItem>
            <Archive className="mr-2 h-4 w-4" />
            <span>Archive</span>
            <kbd className="ml-auto text-xs text-muted-foreground">E</kbd>
          </CommandItem>
          <CommandItem>
            <Trash2 className="mr-2 h-4 w-4" />
            <span>Delete</span>
            <kbd className="ml-auto text-xs text-muted-foreground">⌘⌫</kbd>
          </CommandItem>
          <CommandItem>
            <Tag className="mr-2 h-4 w-4" />
            <span>Add Label</span>
            <kbd className="ml-auto text-xs text-muted-foreground">L</kbd>
          </CommandItem>
        </CommandGroup>

        <CommandSeparator />

        <CommandGroup heading="Settings">
          <CommandItem onSelect={() => handleSelect(() => onNavigate("search"))}>
            <Search className="mr-2 h-4 w-4" />
            <span>Search</span>
            <kbd className="ml-auto text-xs text-muted-foreground">⌘K</kbd>
          </CommandItem>
          <CommandItem onSelect={() => handleSelect(() => onNavigate("settings"))}>
            <Settings className="mr-2 h-4 w-4" />
            <span>Settings</span>
            <kbd className="ml-auto text-xs text-muted-foreground">⌘,</kbd>
          </CommandItem>
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  )
}
