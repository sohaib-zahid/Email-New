export type ShapeType = "circle" | "triangle" | "square" | "diamond"

export type AnimationMode = "analyze" | "think" | "connect" | "intense" | "deep" | "transfer"

export interface Email {
  id: string
  from: string
  fromEmail: string
  subject: string
  preview: string
  body: string
  timestamp: Date
  read: boolean
  starred: boolean
  labels: string[]
  aiSuggestion?: string
}

export interface AIAgent {
  id: string
  name: string
  description: string
  icon: string
  mode: AnimationMode
  active: boolean
}
