"use client"

import { useState } from "react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Separator } from "@/components/ui/separator"
import { Textarea } from "@/components/ui/textarea"
import { X, Reply, ReplyAll, Forward, Archive, Trash2, MoreHorizontal, Star, Sparkles, Clock, Send, Paperclip, Smile, Mic } from "lucide-react"
import { formatDistanceToNow } from "date-fns"
import { cn } from "@/lib/utils"
import { useStylePreferences, getGlassClasses } from "@/contexts/style-preferences-context"
import { ChevronDown, ChevronUp } from "lucide-react"

interface EmailThreadProps {
  emailId: string
  onClose: () => void
}

export function EmailThread({ emailId, onClose }: EmailThreadProps) {
  const [showReply, setShowReply] = useState(false)
  const [replyText, setReplyText] = useState("")
  const [showInsights, setShowInsights] = useState(false)
  const stylePrefs = useStylePreferences()
  const glassClasses = getGlassClasses(stylePrefs.glassStyle)
  const isLight = stylePrefs.globalTheme === "light"
  
  const email = {
    id: emailId,
    from: "Sarah Johnson",
    fromEmail: "sarah@company.com",
    subject: "Q4 Marketing Campaign Review",
    timestamp: new Date(Date.now() - 1000 * 60 * 30),
    body: `Hi team,

I've compiled the results from our Q4 campaign and the numbers are looking fantastic! Here are the key highlights:

• Email open rate increased by 45% compared to Q3
• Click-through rate improved by 32%
• Conversion rate reached an all-time high of 8.7%
• Overall ROI: 312%

The A/B testing we implemented for subject lines made a huge difference. The personalized subject lines performed 60% better than generic ones.

I've attached the full report with detailed breakdowns by channel, demographic, and geographic region. Let's schedule a meeting to discuss how we can replicate this success in Q1 2026.

What does everyone think about doubling down on the personalization strategy?

Best regards,
Sarah`,
    read: false,
    starred: true,
    labels: ["work", "urgent"],
    aiSuggestions: [
      "This email contains positive metrics and a meeting request",
      "Suggested reply: Acknowledge the great results and propose meeting times",
      "Action required: Schedule Q1 planning meeting",
    ],
  }

  return (
    <div className={cn(
      "w-[600px] h-full relative flex-shrink-0 overflow-hidden",
      isLight ? "border-l border-gray-200" : "border-l border-white/10"
    )}>
      {/* Glass background */}
      <div className={cn("absolute inset-0 border rounded-none", glassClasses)} />

      <div className="relative z-10 h-full flex flex-col overflow-hidden">
        {/* Header */}
        <div className={cn("p-4", isLight ? "border-b border-gray-200" : "border-b border-white/10")}>
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0 pr-4">
              <h2 className={cn("text-xl font-bold mb-2", isLight ? "text-gray-900" : "text-white")}>{email.subject}</h2>
              <div className="flex flex-wrap gap-2">
                {email.labels.map((label) => (
                  <Badge key={label} variant="secondary" className={cn(
                    "border-0",
                    isLight ? "bg-gray-200 text-gray-700" : "bg-white/10 text-white/70"
                  )}>
                    {label}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="flex items-center gap-2 flex-shrink-0">
              <Button
                size="icon"
                variant="ghost"
                className={cn(
                  "h-8 w-8",
                  isLight ? "text-gray-600 hover:text-gray-900 hover:bg-black/10" : "text-white/70 hover:text-white hover:bg-white/10"
                )}
                title="Voice command for email thread"
              >
                <Mic className="h-4 w-4" />
              </Button>
              <Button
                size="icon"
                variant="ghost"
                onClick={onClose}
                className={cn(
                  isLight ? "text-gray-900 hover:bg-black/10" : "text-white hover:bg-white/10"
                )}
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Email Content */}
        <ScrollArea className="flex-1 overflow-y-auto">
          <div className="p-6 pb-20">
            {/* Sender Info */}
            <div className="flex items-start gap-3 mb-6">
              <Avatar className="h-10 w-10">
                <AvatarFallback className="bg-gradient-to-br from-cyan-500 to-blue-500 text-white">
                  {email.from
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </AvatarFallback>
              </Avatar>
              <div className="flex-1">
                <div className="flex items-start justify-between">
                  <div>
                    <p className={cn("font-semibold", isLight ? "text-gray-900" : "text-white")}>{email.from}</p>
                    <p className={cn("text-sm", isLight ? "text-gray-600" : "text-white/60")}>{email.fromEmail}</p>
                  </div>
                  <div className="text-right">
                    <p className={cn("text-sm flex items-center gap-1", isLight ? "text-gray-600" : "text-white/60")}>
                      <Clock className="h-3 w-3" />
                      {formatDistanceToNow(email.timestamp, { addSuffix: true })}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <Separator className={cn("mb-6", isLight ? "bg-gray-200" : "bg-white/10")} />

            {/* Email Body */}
            <div className="prose prose-invert max-w-none">
              <div className={cn("whitespace-pre-wrap leading-relaxed", isLight ? "text-gray-800" : "text-white/90")}>{email.body}</div>
            </div>

            {/* Inline Reply */}
            {showReply && (
              <div className="mt-8 pt-6 border-t border-white/10">
                <div className="flex items-start gap-3 mb-4">
                  <Avatar className="h-8 w-8">
                    <AvatarFallback className="bg-gradient-to-br from-purple-500 to-pink-500 text-white text-sm">
                      ME
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <p className="text-sm font-medium text-white/70 mb-3">Reply to {email.from}</p>
                    <Textarea
                      value={replyText}
                      onChange={(e) => setReplyText(e.target.value)}
                      placeholder="Write your reply..."
                      className="bg-white/5 border-white/10 text-white placeholder:text-white/40 min-h-[120px] focus-visible:ring-1 focus-visible:ring-white/20 resize-none"
                    />
                    <div className="flex items-center justify-between mt-3">
                      <div className="flex items-center gap-2">
                        <Button size="sm" variant="ghost" className="h-8 text-white/70 hover:text-white hover:bg-white/10">
                          <Paperclip className="h-4 w-4 mr-1.5" />
                          Attach
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 text-white/70 hover:text-white hover:bg-white/10">
                          <Smile className="h-4 w-4 mr-1.5" />
                          Emoji
                        </Button>
                        <Button size="sm" variant="ghost" className="h-8 text-cyan-400 hover:text-cyan-300 hover:bg-white/10">
                          <Sparkles className="h-4 w-4 mr-1.5" />
                          AI Assist
                        </Button>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button 
                          size="sm" 
                          variant="ghost" 
                          onClick={() => {
                            setShowReply(false)
                            setReplyText("")
                          }}
                          className="h-8 text-white/70 hover:text-white hover:bg-white/10"
                        >
                          Cancel
                        </Button>
                        <Button 
                          size="sm" 
                          className="h-8 bg-white hover:bg-gray-100 text-black"
                          disabled={!replyText.trim()}
                        >
                          <Send className="h-3.5 w-3.5 mr-1.5" />
                          Send
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* AI Insights - Collapsible Above Reply */}
        {showInsights && (
          <div className={cn(
            "p-4 bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border-t",
            isLight ? "border-gray-200" : "border-white/10"
          )}>
            <div className="flex items-start gap-3">
              <Sparkles className="h-5 w-5 text-cyan-400 flex-shrink-0 mt-0.5" />
              <div className="flex-1">
                <div className="flex items-center justify-between mb-2">
                  <h3 className={cn("text-sm font-semibold", isLight ? "text-gray-900" : "text-white")}>AI Insights</h3>
                  <Button
                    size="icon"
                    variant="ghost"
                    className="h-7 w-7 text-cyan-400 hover:text-cyan-300 hover:bg-white/10"
                    title="Voice command for AI Insights"
                  >
                    <Mic className="h-3.5 w-3.5" />
                  </Button>
                </div>
                <div className="space-y-1">
                  {email.aiSuggestions.map((suggestion, i) => (
                    <p key={i} className={cn("text-sm", isLight ? "text-gray-700" : "text-white/80")}>
                      • {suggestion}
                    </p>
                  ))}
                </div>
                <Button size="sm" className="mt-3 bg-white/90 hover:bg-white text-black">
                  <Sparkles className="h-3 w-3 mr-2" />
                  Generate Smart Reply
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Sticky Footer with Actions */}
        <div className={cn(
          "border-t backdrop-blur-xl p-3",
          isLight ? "bg-white/80 border-gray-200" : "bg-black/80 border-white/10"
        )}>
          {/* AI Insights Toggle */}
          <Button
            size="sm"
            variant="ghost"
            onClick={() => setShowInsights(!showInsights)}
            className={cn(
              "w-full mb-2 justify-between h-8",
              isLight ? "text-gray-700 hover:bg-black/10" : "text-white/70 hover:bg-white/10"
            )}
          >
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-cyan-400" />
              AI Insights
            </span>
            {showInsights ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
          </Button>
          
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              onClick={() => setShowReply(!showReply)}
              className={cn(
                "bg-white hover:bg-gray-100 text-black h-9",
                showReply && "bg-gray-200"
              )}
            >
              <Reply className="h-4 w-4 mr-2" />
              Reply
            </Button>
            <Button size="sm" variant="outline" className={cn(
              "h-9",
              isLight ? "border-gray-300 bg-white hover:bg-gray-100 text-gray-900" : "border-white/20 bg-white/5 hover:bg-white/10 text-white"
            )}>
              <ReplyAll className="h-4 w-4 mr-2" />
              Reply All
            </Button>
            <Button size="sm" variant="outline" className={cn(
              "h-9",
              isLight ? "border-gray-300 bg-white hover:bg-gray-100 text-gray-900" : "border-white/20 bg-white/5 hover:bg-white/10 text-white"
            )}>
              <Forward className="h-4 w-4 mr-2" />
              Forward
            </Button>
            <div className="flex-1" />
            <Button size="icon" variant="ghost" className={cn(
              "h-9 w-9",
              isLight ? "text-gray-700 hover:bg-black/10" : "text-white hover:bg-white/10"
            )}>
              <Star className={email.starred ? "h-4 w-4 fill-yellow-400 text-yellow-400" : "h-4 w-4"} />
            </Button>
            <Button size="icon" variant="ghost" className={cn(
              "h-9 w-9",
              isLight ? "text-gray-700 hover:bg-black/10" : "text-white hover:bg-white/10"
            )}>
              <Archive className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className={cn(
              "h-9 w-9",
              isLight ? "text-gray-700 hover:bg-black/10" : "text-white hover:bg-white/10"
            )}>
              <Trash2 className="h-4 w-4" />
            </Button>
            <Button size="icon" variant="ghost" className={cn(
              "h-9 w-9",
              isLight ? "text-gray-700 hover:bg-black/10" : "text-white hover:bg-white/10"
            )}>
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
