"use client"

import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Kbd } from "@/components/ui/kbd"

interface ShortcutsHelpProps {
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ShortcutsHelp({ open, onOpenChange }: ShortcutsHelpProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-2xl max-h-[80vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Keyboard Shortcuts</DialogTitle>
          <DialogDescription>Navigate faster with these keyboard shortcuts</DialogDescription>
        </DialogHeader>

        <div className="space-y-6">
          <ShortcutSection
            title="Quick Actions"
            shortcuts={[
              { keys: ["⌘", "K"], description: "Open command palette" },
              { keys: ["/"], description: "Search emails" },
              { keys: ["C"], description: "Compose new email" },
              { keys: ["⌘", "V"], description: "Voice command" },
              { keys: ["⌘", "A"], description: "Open AI copilot" },
              { keys: ["⌘", "B"], description: "Toggle sidebar" },
              { keys: ["?"], description: "Show this help" },
            ]}
          />

          <ShortcutSection
            title="Navigation"
            shortcuts={[
              { keys: ["G", "then", "I"], description: "Go to Inbox" },
              { keys: ["G", "then", "S"], description: "Go to Starred" },
              { keys: ["G", "then", "T"], description: "Go to Sent" },
              { keys: ["G", "then", "D"], description: "Go to Drafts" },
              { keys: ["G", "then", "A"], description: "Go to AI Agents" },
            ]}
          />

          <ShortcutSection
            title="Email Actions"
            shortcuts={[
              { keys: ["E"], description: "Archive email" },
              { keys: ["⌘", "⌫"], description: "Delete email" },
              { keys: ["S"], description: "Star email" },
              { keys: ["L"], description: "Add label" },
              { keys: ["R"], description: "Reply" },
              { keys: ["A"], description: "Reply all" },
              { keys: ["F"], description: "Forward" },
            ]}
          />

          <ShortcutSection
            title="AI Modes"
            shortcuts={[
              { keys: ["⌘", "1"], description: "Analyze mode" },
              { keys: ["⌘", "2"], description: "Think mode" },
              { keys: ["⌘", "3"], description: "Connect mode" },
              { keys: ["⌘", "4"], description: "Intense mode" },
              { keys: ["⌘", "5"], description: "Deep mode" },
              { keys: ["⌘", "6"], description: "Transfer mode" },
            ]}
          />
        </div>
      </DialogContent>
    </Dialog>
  )
}

function ShortcutSection({ title, shortcuts }: { title: string; shortcuts: { keys: string[]; description: string }[] }) {
  return (
    <div>
      <h3 className="font-semibold mb-3">{title}</h3>
      <div className="space-y-2">
        {shortcuts.map((shortcut, index) => (
          <div key={index} className="flex items-center justify-between">
            <span className="text-sm text-muted-foreground">{shortcut.description}</span>
            <div className="flex items-center gap-1">
              {shortcut.keys.map((key, i) => (
                <Kbd key={i}>{key}</Kbd>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
