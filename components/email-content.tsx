"use client"

import { EmailList } from "@/components/email-list"
import { EmailThread } from "@/components/email-thread"
import { AIAgentsPanel } from "@/components/ai-agents-panel"
import { ComposeEmail } from "@/components/compose-email"
import { SettingsView } from "@/components/settings-view"
import { SearchView } from "@/components/search-view"
import type { AnimationMode } from "@/components/email-app"

interface EmailContentProps {
  currentView: string
  selectedEmail: string | null
  onSelectEmail: (id: string | null) => void
  onViewChange: (view: any) => void
  currentMode: AnimationMode
  onBlurChange?: (value: number) => void
  currentBlur?: number
}

export function EmailContent({
  currentView,
  selectedEmail,
  onSelectEmail,
  onViewChange,
  currentMode,
  onBlurChange,
  currentBlur,
}: EmailContentProps) {
  // Full screen views (no email thread)
  if (currentView === "ai-agents") {
    return (
      <div className="flex-1 h-full overflow-hidden">
        <AIAgentsPanel currentMode={currentMode} />
      </div>
    )
  }

  if (currentView === "settings") {
    return (
      <div className="flex-1 h-full overflow-hidden">
        <SettingsView onBlurChange={onBlurChange} currentBlur={currentBlur} />
      </div>
    )
  }

  if (currentView === "search") {
    return (
      <div className="flex-1 h-full overflow-hidden">
        <SearchView onSelectEmail={onSelectEmail} />
      </div>
    )
  }

  // Compose view appears in inbox area, email thread stays visible if selected
  return (
    <div className="flex flex-1 h-full gap-6 overflow-hidden">
      {currentView === "compose" ? (
        <ComposeEmail onClose={() => onViewChange("inbox")} currentMode={currentMode} />
      ) : (
        <EmailList view={currentView} selectedEmail={selectedEmail} onSelectEmail={onSelectEmail} />
      )}
      {selectedEmail && <EmailThread emailId={selectedEmail} onClose={() => onSelectEmail(null)} />}
    </div>
  )
}
