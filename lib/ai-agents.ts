export interface AIAgent {
  id: string
  name: string
  description: string
  icon: string
  active: boolean
  color: string
  category: "email" | "automation" | "productivity" | "analysis" | "campaign"
  capabilities: string[]
}

export const AI_AGENTS: AIAgent[] = [
  // Email Management (6 agents)
  {
    id: "smart-reply",
    name: "Smart Reply",
    description: "Generate contextual, tone-matched responses instantly",
    icon: "MessageSquare",
    active: true,
    color: "from-blue-500 to-cyan-500",
    category: "email",
    capabilities: ["compose", "reply", "tone-matching", "context-aware"]
  },
  {
    id: "priority-inbox",
    name: "Priority Triage",
    description: "Auto-prioritize and categorize incoming emails",
    icon: "Target",
    active: true,
    color: "from-purple-500 to-pink-500",
    category: "email",
    capabilities: ["prioritization", "categorization", "vip-detection"]
  },
  {
    id: "summarizer",
    name: "Email Summarizer",
    description: "Instant thread summaries and key action items",
    icon: "FileSearch",
    active: true,
    color: "from-green-500 to-emerald-500",
    category: "email",
    capabilities: ["summarization", "action-extraction", "thread-analysis"]
  },
  {
    id: "spam-guardian",
    name: "Spam Guardian",
    description: "Advanced spam, phishing, and threat detection",
    icon: "Shield",
    active: true,
    color: "from-red-500 to-orange-500",
    category: "email",
    capabilities: ["spam-detection", "threat-analysis", "link-scanning"]
  },
  {
    id: "attachment-pro",
    name: "Attachment Pro",
    description: "Smart file organization and quick access",
    icon: "Paperclip",
    active: true,
    color: "from-amber-500 to-yellow-500",
    category: "email",
    capabilities: ["file-extraction", "organization", "preview"]
  },
  {
    id: "follow-up",
    name: "Follow-Up Assistant",
    description: "Track responses and auto-remind for unanswered emails",
    icon: "Clock",
    active: true,
    color: "from-indigo-500 to-blue-500",
    category: "email",
    capabilities: ["tracking", "reminders", "follow-up-suggestions"]
  },

  // Campaign & Marketing (6 agents)
  {
    id: "drip-campaign",
    name: "Drip Campaign Manager",
    description: "Automated multi-step email sequences",
    icon: "Zap",
    active: false,
    color: "from-violet-500 to-purple-500",
    category: "campaign",
    capabilities: ["drip-sequences", "scheduling", "personalization"]
  },
  {
    id: "nurture-flow",
    name: "Nurture Flow Builder",
    description: "Build relationship nurturing campaigns",
    icon: "Heart",
    active: false,
    color: "from-rose-500 to-pink-500",
    category: "campaign",
    capabilities: ["nurture-campaigns", "segmentation", "engagement-tracking"]
  },
  {
    id: "newsletter-gen",
    name: "Newsletter Generator",
    description: "Create beautiful newsletters with AI",
    icon: "Newspaper",
    active: false,
    color: "from-cyan-500 to-teal-500",
    category: "campaign",
    capabilities: ["newsletter-creation", "template-generation", "content-curation"]
  },
  {
    id: "ab-tester",
    name: "A/B Test Optimizer",
    description: "Test subject lines, content, and timing",
    icon: "TrendingUp",
    active: false,
    color: "from-green-500 to-lime-500",
    category: "campaign",
    capabilities: ["ab-testing", "optimization", "analytics"]
  },
  {
    id: "segment-master",
    name: "Segment Master",
    description: "Advanced audience segmentation and targeting",
    icon: "Users",
    active: false,
    color: "from-orange-500 to-red-500",
    category: "campaign",
    capabilities: ["segmentation", "targeting", "persona-building"]
  },
  {
    id: "campaign-analytics",
    name: "Campaign Analytics",
    description: "Real-time campaign performance insights",
    icon: "BarChart",
    active: false,
    color: "from-blue-500 to-indigo-500",
    category: "campaign",
    capabilities: ["analytics", "reporting", "insights"]
  },

  // Productivity (6 agents)
  {
    id: "smart-scheduler",
    name: "Smart Scheduler",
    description: "Extract and schedule meetings automatically",
    icon: "CalendarCheck",
    active: true,
    color: "from-yellow-500 to-amber-500",
    category: "productivity",
    capabilities: ["meeting-extraction", "calendar-integration", "availability"]
  },
  {
    id: "task-extractor",
    name: "Task Extractor",
    description: "Convert emails into actionable tasks",
    icon: "CheckSquare",
    active: true,
    color: "from-teal-500 to-cyan-500",
    category: "productivity",
    capabilities: ["task-extraction", "todo-creation", "deadline-detection"]
  },
  {
    id: "template-library",
    name: "Template Library",
    description: "Smart template suggestions and management",
    icon: "FileText",
    active: true,
    color: "from-purple-500 to-violet-500",
    category: "productivity",
    capabilities: ["templates", "snippets", "quick-replies"]
  },
  {
    id: "voice-dictation",
    name: "Voice Dictation",
    description: "Compose emails by speaking naturally",
    icon: "Mic",
    active: true,
    color: "from-pink-500 to-rose-500",
    category: "productivity",
    capabilities: ["voice-to-text", "dictation", "voice-commands"]
  },
  {
    id: "smart-search",
    name: "Smart Search",
    description: "Natural language email search",
    icon: "Search",
    active: true,
    color: "from-blue-500 to-cyan-500",
    category: "productivity",
    capabilities: ["nl-search", "semantic-search", "filters"]
  },
  {
    id: "bulk-actions",
    name: "Bulk Actions Pro",
    description: "Process multiple emails with AI assistance",
    icon: "Layers",
    active: true,
    color: "from-indigo-500 to-purple-500",
    category: "productivity",
    capabilities: ["bulk-processing", "batch-actions", "automation"]
  },

  // Analysis & Insights (5 agents)
  {
    id: "tone-analyzer",
    name: "Tone Analyzer",
    description: "Analyze email sentiment and emotional tone",
    icon: "Smile",
    active: true,
    color: "from-indigo-500 to-violet-500",
    category: "analysis",
    capabilities: ["sentiment-analysis", "tone-detection", "emotion-recognition"]
  },
  {
    id: "contact-insights",
    name: "Contact Insights",
    description: "Build comprehensive contact profiles",
    icon: "User",
    active: true,
    color: "from-green-500 to-emerald-500",
    category: "analysis",
    capabilities: ["profile-building", "interaction-history", "relationship-strength"]
  },
  {
    id: "pattern-detector",
    name: "Pattern Detector",
    description: "Identify email patterns and trends",
    icon: "Activity",
    active: true,
    color: "from-orange-500 to-amber-500",
    category: "analysis",
    capabilities: ["pattern-recognition", "trend-analysis", "anomaly-detection"]
  },
  {
    id: "response-predictor",
    name: "Response Predictor",
    description: "Predict response likelihood and timing",
    icon: "Brain",
    active: true,
    color: "from-purple-500 to-pink-500",
    category: "analysis",
    capabilities: ["prediction", "timing-optimization", "engagement-scoring"]
  },
  {
    id: "email-health",
    name: "Email Health Monitor",
    description: "Track deliverability and sender reputation",
    icon: "HeartPulse",
    active: true,
    color: "from-red-500 to-rose-500",
    category: "analysis",
    capabilities: ["deliverability", "reputation-tracking", "health-metrics"]
  },

  // Automation & Advanced (5 agents)
  {
    id: "workflow-builder",
    name: "Workflow Builder",
    description: "Create custom email automation workflows",
    icon: "GitBranch",
    active: false,
    color: "from-cyan-500 to-blue-500",
    category: "automation",
    capabilities: ["workflow-creation", "automation", "triggers"]
  },
  {
    id: "crm-sync",
    name: "CRM Sync Master",
    description: "Bi-directional CRM synchronization",
    icon: "Database",
    active: false,
    color: "from-violet-500 to-purple-500",
    category: "automation",
    capabilities: ["crm-integration", "data-sync", "field-mapping"]
  },
  {
    id: "smart-labels",
    name: "Smart Labels",
    description: "Auto-categorize and label emails intelligently",
    icon: "Tag",
    active: true,
    color: "from-green-500 to-teal-500",
    category: "automation",
    capabilities: ["auto-labeling", "categorization", "tagging"]
  },
  {
    id: "auto-responder",
    name: "Auto Responder Pro",
    description: "Intelligent out-of-office and auto-replies",
    icon: "Send",
    active: false,
    color: "from-blue-500 to-indigo-500",
    category: "automation",
    capabilities: ["auto-replies", "context-aware-responses", "scheduling"]
  },
  {
    id: "integration-hub",
    name: "Integration Hub",
    description: "Connect with 1000+ apps and services",
    icon: "Plug",
    active: false,
    color: "from-amber-500 to-orange-500",
    category: "automation",
    capabilities: ["integrations", "webhooks", "api-connections"]
  }
]

export function getAgentsByCategory(category: AIAgent["category"]) {
  return AI_AGENTS.filter(agent => agent.category === category)
}

export function getActiveAgents() {
  return AI_AGENTS.filter(agent => agent.active)
}

export function getAgentById(id: string) {
  return AI_AGENTS.find(agent => agent.id === id)
}
