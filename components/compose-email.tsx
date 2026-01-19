"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import {
  X,
  Send,
  Sparkles,
  Paperclip,
  Clock,
  ImageIcon,
  Smile,
  Minimize2,
  Bold,
  Italic,
  Underline,
  Link2,
  File,
} from "lucide-react"
import { cn } from "@/lib/utils"
import type { AnimationMode } from "@/components/email-app"

interface ComposeEmailProps {
  onClose: () => void
  currentMode: AnimationMode
}

interface Recipient {
  email: string
  name?: string
}

interface Attachment {
  name: string
  size: string
  type: "pdf" | "image" | "doc"
}

export function ComposeEmail({ onClose, currentMode }: ComposeEmailProps) {
  const [recipients, setRecipients] = useState<Recipient[]>([
    { email: "hannah@gmail.com", name: "Hannah" },
    { email: "alex@gmail.com", name: "Alex" },
  ])
  const [subject, setSubject] = useState("Concept of onboarding flow")
  const [body, setBody] = useState(`Hey @hannah,

I've been digging into our onboarding flow and wanted to share a proposal for a new direction.

Best,
Robin`)
  const [showCc, setShowCc] = useState(false)
  const [showBcc, setShowBcc] = useState(false)
  const [isMinimized, setIsMinimized] = useState(false)
  const [showFormatting, setShowFormatting] = useState(false)
  const [attachments, setAttachments] = useState<Attachment[]>([
    { name: "About design.pdf", size: "345 kB", type: "pdf" },
    { name: "Mobile designs.jpg", size: "612 kB", type: "image" },
  ])

  const getInitials = (email: string) => {
    return email.charAt(0).toUpperCase()
  }

  const removeRecipient = (email: string) => {
    setRecipients(recipients.filter((r) => r.email !== email))
  }

  return (
    <div className={cn(
      "flex-1 h-full relative transition-all duration-300",
      isMinimized && "h-14"
    )}>
      {/* Glass background */}
      <div className="absolute inset-0 bg-white/95 backdrop-blur-2xl rounded-none-[1px] border border-gray-200 shadow-xl" />
      
      <div className="relative z-10 h-full flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-gray-200">
          <h2 className="text-sm font-semibold text-gray-900">New email</h2>
          <div className="flex items-center gap-0.5">
            <Button
              size="icon"
              variant="ghost"
              onClick={() => setIsMinimized(!isMinimized)}
              className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            >
              <Minimize2 className="h-3.5 w-3.5" />
            </Button>
            <Button
              size="icon"
              variant="ghost"
              onClick={onClose}
              className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100"
            >
              <X className="h-3.5 w-3.5" />
            </Button>
          </div>
        </div>

        {!isMinimized && (
          <>
            {/* Recipients */}
            <div className="px-4 py-2 border-b border-gray-200 space-y-2">
              <div className="flex items-center gap-2">
                <span className="text-xs text-gray-500 w-6 flex-shrink-0">To</span>
                <div className="flex-1 flex flex-wrap items-center gap-1.5">
                  {recipients.map((recipient) => (
                    <Badge
                      key={recipient.email}
                      variant="secondary"
                      className="bg-gray-100 hover:bg-gray-200 text-gray-900 border-0 px-1.5 py-0.5 rounded-none-none flex items-center gap-1.5 h-6"
                    >
                      <Avatar className="h-4 w-4">
                        <AvatarFallback className="bg-purple-500 text-white text-[10px]">
                          {getInitials(recipient.email)}
                        </AvatarFallback>
                      </Avatar>
                      <span className="text-xs">{recipient.email}</span>
                      <button
                        onClick={() => removeRecipient(recipient.email)}
                        className="hover:bg-gray-300 rounded-none p-0.5"
                      >
                        <X className="h-2.5 w-2.5" />
                      </button>
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => setShowCc(!showCc)}
                    className="text-xs text-gray-500 hover:text-gray-700 px-1.5 py-0.5 rounded-none hover:bg-gray-100"
                  >
                    Cc
                  </button>
                  <button
                    onClick={() => setShowBcc(!showBcc)}
                    className="text-xs text-gray-500 hover:text-gray-700 px-1.5 py-0.5 rounded-none hover:bg-gray-100"
                  >
                    Bcc
                  </button>
                </div>
              </div>
            </div>

            {/* Subject */}
            <div className="px-4 py-2 border-b border-gray-200">
              <Input
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                placeholder="Subject"
                className="border-0 bg-transparent text-sm font-medium text-gray-900 placeholder:text-gray-400 focus-visible:ring-0 px-0 h-7"
              />
            </div>

            {/* Formatting Toolbar */}
            {showFormatting && (
              <div className="px-4 py-1.5 border-b border-gray-200 flex items-center gap-0.5">
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:bg-gray-100">
                  <Bold className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:bg-gray-100">
                  <Italic className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:bg-gray-100">
                  <Underline className="h-3 w-3" />
                </Button>
                <Button size="icon" variant="ghost" className="h-6 w-6 text-gray-600 hover:bg-gray-100">
                  <Link2 className="h-3 w-3" />
                </Button>
              </div>
            )}

            {/* Body */}
            <ScrollArea className="flex-1">
              <div className="p-4">
                <Textarea
                  value={body}
                  onChange={(e) => setBody(e.target.value)}
                  onFocus={() => setShowFormatting(true)}
                  placeholder="Compose email..."
                  className="border-0 bg-transparent text-sm text-gray-900 placeholder:text-gray-400 focus-visible:ring-0 resize-none min-h-[200px] leading-relaxed p-0"
                />
              </div>

              {/* Attachments */}
              {attachments.length > 0 && (
                <div className="px-4 pb-3">
                  <p className="text-xs text-gray-500 mb-2">{attachments.length} attachments</p>
                  <div className="flex gap-2">
                    {attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="bg-gray-50 border border-gray-200 rounded-none-none p-2 flex items-center gap-2 hover:bg-gray-100 transition-colors max-w-[140px]"
                      >
                        <div className="w-7 h-7 bg-red-100 rounded-none flex items-center justify-center flex-shrink-0">
                          <File className="h-3.5 w-3.5 text-red-600" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-medium text-gray-900 truncate">{attachment.name}</p>
                          <p className="text-[10px] text-gray-500">{attachment.size}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </ScrollArea>

            {/* Footer */}
            <div className="px-4 py-2.5 border-t border-gray-200 flex items-center justify-between">
              <div className="flex items-center gap-1">
                <Button size="icon" variant="ghost" className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100" title="Attach file">
                  <Paperclip className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100" title="Add image">
                  <ImageIcon className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100" title="Schedule send">
                  <Clock className="h-3.5 w-3.5" />
                </Button>
                <Button size="icon" variant="ghost" className="h-7 w-7 text-gray-500 hover:text-gray-700 hover:bg-gray-100" title="Add emoji">
                  <Smile className="h-3.5 w-3.5" />
                </Button>
              </div>
              
              <div className="flex items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  className="border-gray-300 hover:bg-gray-100 text-gray-700 h-7 text-xs px-3 bg-transparent"
                >
                  <Sparkles className="h-3 w-3 mr-1.5" />
                  Ask AI
                </Button>
                <Button size="sm" className="bg-black hover:bg-gray-800 text-white h-7 text-xs px-3">
                  Send
                  <Send className="h-3 w-3 ml-1.5" />
                </Button>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
