"use client"

import { useState } from "react"
import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Settings, Sparkles, Bell, Palette, Keyboard, Mail, FileText, Bot } from "lucide-react"
import { useStylePreferences } from "@/contexts/style-preferences-context"

interface SettingsViewProps {
  onBlurChange?: (value: number) => void
  currentBlur?: number
}

export function SettingsView({ onBlurChange, currentBlur = 24 }: SettingsViewProps) {
  const [notifications, setNotifications] = useState(true)
  const [aiEnabled, setAiEnabled] = useState(true)
  const [soundEnabled, setSoundEnabled] = useState(true)
  const [showSaved, setShowSaved] = useState(false)
  const stylePrefs = useStylePreferences()
  const blurAmount = currentBlur ?? 24

  const handleBlurChange = (value: number[]) => {
    const newBlur = value[0]
    stylePrefs.updateGlobalStyle({ blurAmount: newBlur })
    onBlurChange?.(newBlur)
  }

  const handleSave = () => {
    // Settings are already saved automatically via context + localStorage
    // This just shows confirmation to the user
    setShowSaved(true)
    setTimeout(() => setShowSaved(false), 2000)
  }

  return (
    <div className="flex-1 h-full flex flex-col pointer-events-auto">
      <div className="p-6 border-b border-white/10 bg-black/60 backdrop-blur-xl">
        <div className="flex items-center gap-3">
          <Settings className="h-6 w-6 text-white" />
          <h1 className="text-3xl font-bold text-white drop-shadow-lg">Settings</h1>
        </div>
        <p className="text-white/90 mt-2 drop-shadow">Customize your email experience</p>
      </div>

      <div className="flex-1 overflow-y-auto pointer-events-auto">
        <div className="p-6 space-y-8 max-w-3xl pointer-events-auto">
          {/* AI Settings */}
          <div className="pointer-events-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">AI Features</h2>
            </div>
            <div className="space-y-4 p-4 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 shadow-xl pointer-events-auto">
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="space-y-1">
                  <Label className="text-white font-medium">Enable AI Assistant</Label>
                  <p className="text-sm text-white/80">Use AI-powered features for email composition</p>
                </div>
                <Switch checked={aiEnabled} onCheckedChange={setAiEnabled} className="pointer-events-auto" />
              </div>
              <Separator className="bg-white/20" />
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="space-y-1">
                  <Label className="text-white font-medium">Smart Reply</Label>
                  <p className="text-sm text-white/80">Generate quick replies with AI</p>
                </div>
                <Switch defaultChecked className="pointer-events-auto" />
              </div>
              <Separator className="bg-white/20" />
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="space-y-1">
                  <Label className="text-white font-medium">Priority Inbox</Label>
                  <p className="text-sm text-white/80">Automatically sort important emails</p>
                </div>
                <Switch defaultChecked className="pointer-events-auto" />
              </div>
            </div>
          </div>

          {/* Notifications */}
          <div className="pointer-events-auto">
            <div className="flex items-center gap-2 mb-4">
              <Bell className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Notifications</h2>
            </div>
            <div className="space-y-4 p-4 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 shadow-xl pointer-events-auto">
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="space-y-1">
                  <Label className="text-white font-medium">Enable Notifications</Label>
                  <p className="text-sm text-white/80">Get notified about new emails</p>
                </div>
                <Switch checked={notifications} onCheckedChange={setNotifications} className="pointer-events-auto" />
              </div>
              <Separator className="bg-white/20" />
              <div className="flex items-center justify-between pointer-events-auto">
                <div className="space-y-1">
                  <Label className="text-white font-medium">Sound Alerts</Label>
                  <p className="text-sm text-white/80">Play sound for new messages</p>
                </div>
                <Switch checked={soundEnabled} onCheckedChange={setSoundEnabled} className="pointer-events-auto" />
              </div>
            </div>
          </div>

          {/* Style Customization */}
          <div className="pointer-events-auto">
            <div className="flex items-center gap-2 mb-4">
              <Palette className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Style Customization</h2>
            </div>
            <div className="p-4 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 shadow-xl pointer-events-auto">
              <Tabs defaultValue="inbox" className="w-full">
                <TabsList className="grid w-full grid-cols-3 bg-black/30">
                  <TabsTrigger value="inbox" className="data-[state=active]:bg-white/10">
                    <Mail className="h-4 w-4 mr-2" />
                    Inbox
                  </TabsTrigger>
                  <TabsTrigger value="email" className="data-[state=active]:bg-white/10">
                    <FileText className="h-4 w-4 mr-2" />
                    Email Details
                  </TabsTrigger>
                  <TabsTrigger value="ai" className="data-[state=active]:bg-white/10">
                    <Bot className="h-4 w-4 mr-2" />
                    AI Copilot
                  </TabsTrigger>
                </TabsList>

                {/* Inbox Customization */}
                <TabsContent value="inbox" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Color Theme</Label>
                    <Select value={stylePrefs.inboxTheme} onValueChange={(v) => stylePrefs.updateInboxStyle({ inboxTheme: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="midnight">Midnight Blue</SelectItem>
                        <SelectItem value="sunset">Sunset</SelectItem>
                        <SelectItem value="ocean">Ocean</SelectItem>
                        <SelectItem value="forest">Forest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Border Style</Label>
                    <Select value={stylePrefs.inboxBorderStyle} onValueChange={(v) => stylePrefs.updateInboxStyle({ inboxBorderStyle: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rounded">Rounded</SelectItem>
                        <SelectItem value="sharp">Sharp</SelectItem>
                        <SelectItem value="pill">Pill</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Density</Label>
                    <Select value={stylePrefs.inboxDensity} onValueChange={(v) => stylePrefs.updateInboxStyle({ inboxDensity: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="cozy">Cozy</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Font Size</Label>
                    <Select value={stylePrefs.inboxFontSize} onValueChange={(v) => stylePrefs.updateInboxStyle({ inboxFontSize: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                {/* Email Details Customization */}
                <TabsContent value="email" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Color Theme</Label>
                    <Select value={stylePrefs.emailTheme} onValueChange={(v) => stylePrefs.updateEmailStyle({ emailTheme: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="midnight">Midnight Blue</SelectItem>
                        <SelectItem value="sunset">Sunset</SelectItem>
                        <SelectItem value="ocean">Ocean</SelectItem>
                        <SelectItem value="forest">Forest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Border Style</Label>
                    <Select value={stylePrefs.emailBorderStyle} onValueChange={(v) => stylePrefs.updateEmailStyle({ emailBorderStyle: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rounded">Rounded</SelectItem>
                        <SelectItem value="sharp">Sharp</SelectItem>
                        <SelectItem value="pill">Pill</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Font Size</Label>
                    <Select value={stylePrefs.emailFontSize} onValueChange={(v) => stylePrefs.updateEmailStyle({ emailFontSize: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="large">Large</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>

                {/* AI Copilot Customization */}
                <TabsContent value="ai" className="space-y-4 mt-4">
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Color Theme</Label>
                    <Select value={stylePrefs.aiTheme} onValueChange={(v) => stylePrefs.updateAIStyle({ aiTheme: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="dark">Dark</SelectItem>
                        <SelectItem value="light">Light</SelectItem>
                        <SelectItem value="midnight">Midnight Blue</SelectItem>
                        <SelectItem value="sunset">Sunset</SelectItem>
                        <SelectItem value="ocean">Ocean</SelectItem>
                        <SelectItem value="forest">Forest</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Border Style</Label>
                    <Select value={stylePrefs.aiBorderStyle} onValueChange={(v) => stylePrefs.updateAIStyle({ aiBorderStyle: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="rounded">Rounded</SelectItem>
                        <SelectItem value="sharp">Sharp</SelectItem>
                        <SelectItem value="pill">Pill</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <Separator className="bg-white/20" />
                  <div className="space-y-2">
                    <Label className="text-white font-medium">Density</Label>
                    <Select value={stylePrefs.aiDensity} onValueChange={(v) => stylePrefs.updateAIStyle({ aiDensity: v as any })}>
                      <SelectTrigger className="bg-black/30 border-white/30 text-white">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="comfortable">Comfortable</SelectItem>
                        <SelectItem value="cozy">Cozy</SelectItem>
                        <SelectItem value="compact">Compact</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </div>

          {/* Global Appearance */}
          <div className="pointer-events-auto">
            <div className="flex items-center gap-2 mb-4">
              <Sparkles className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Global Appearance</h2>
            </div>
            <div className="space-y-4 p-4 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 shadow-xl pointer-events-auto">
              <div className="space-y-2 pointer-events-auto">
                <Label className="text-white font-medium">Animation Mode</Label>
                <Select defaultValue="analyze">
                  <SelectTrigger className="bg-black/30 border-white/30 text-white pointer-events-auto hover:bg-black/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="pointer-events-auto">
                    <SelectItem value="analyze">Analyze</SelectItem>
                    <SelectItem value="think">Think</SelectItem>
                    <SelectItem value="connect">Connect</SelectItem>
                    <SelectItem value="intense">Intense</SelectItem>
                    <SelectItem value="deep">Deep</SelectItem>
                    <SelectItem value="transfer">Transfer</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Separator className="bg-white/20" />
              <div className="space-y-3 pointer-events-auto">
                <div className="flex items-center justify-between">
                  <Label className="text-white font-medium">Glass Blur Amount</Label>
                  <span className="text-sm text-white/90 font-mono bg-black/30 px-2 py-1 rounded">{stylePrefs.blurAmount}px</span>
                </div>
                <div className="pointer-events-auto relative z-50">
                  <Slider
                    value={[stylePrefs.blurAmount]}
                    onValueChange={handleBlurChange}
                    min={0}
                    max={120}
                    step={4}
                    className="w-full pointer-events-auto cursor-pointer"
                  />
                </div>
                <p className="text-xs text-white/70">Adjust the blur intensity of glass components</p>
              </div>
              <Separator className="bg-white/20" />
              <div className="space-y-2 pointer-events-auto">
                <Label className="text-white font-medium">UI Theme Mode</Label>
                <Select value={stylePrefs.globalTheme} onValueChange={(v) => stylePrefs.updateGlobalStyle({ globalTheme: v as any })}>
                  <SelectTrigger className="bg-black/30 border-white/30 text-white pointer-events-auto hover:bg-black/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="pointer-events-auto">
                    <SelectItem value="dark">Dark Mode</SelectItem>
                    <SelectItem value="light">Light Mode</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-white/70">Switch between dark and light UI theme</p>
              </div>
              <Separator className="bg-white/20" />
              <div className="space-y-2 pointer-events-auto">
                <Label className="text-white font-medium">Glass Style</Label>
                <Select value={stylePrefs.glassStyle} onValueChange={(v) => stylePrefs.updateGlobalStyle({ glassStyle: v as any })}>
                  <SelectTrigger className="bg-black/30 border-white/30 text-white pointer-events-auto hover:bg-black/40">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent className="pointer-events-auto">
                    <SelectItem value="dark">Dark Glass</SelectItem>
                    <SelectItem value="white">White Glass</SelectItem>
                  </SelectContent>
                </Select>
                <p className="text-xs text-white/70">Choose between dark or white glass effect for components</p>
              </div>
            </div>
          </div>

          {/* Keyboard Shortcuts */}
          <div className="pointer-events-auto">
            <div className="flex items-center gap-2 mb-4">
              <Keyboard className="h-5 w-5 text-cyan-400 drop-shadow-lg" />
              <h2 className="text-xl font-semibold text-white drop-shadow-lg">Keyboard Shortcuts</h2>
            </div>
            <div className="p-4 rounded-lg bg-black/40 backdrop-blur-md border border-white/20 shadow-xl space-y-3">
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/90">Compose email</span>
                <kbd className="px-3 py-1.5 bg-black/40 border border-white/20 rounded text-white font-mono text-xs shadow">C</kbd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/90">Search</span>
                <kbd className="px-3 py-1.5 bg-black/40 border border-white/20 rounded text-white font-mono text-xs shadow">Cmd + K</kbd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/90">Go to Inbox</span>
                <kbd className="px-3 py-1.5 bg-black/40 border border-white/20 rounded text-white font-mono text-xs shadow">G then I</kbd>
              </div>
              <div className="flex items-center justify-between text-sm">
                <span className="text-white/90">AI Agents</span>
                <kbd className="px-3 py-1.5 bg-black/40 border border-white/20 rounded text-white font-mono text-xs shadow">G then A</kbd>
              </div>
            </div>
          </div>

          {/* Save Button */}
          <div className="flex items-center justify-end gap-2 pt-4 pointer-events-auto">
            {showSaved && (
              <span className="text-sm text-green-400 font-medium">Settings saved successfully!</span>
            )}
            <Button 
              variant="outline" 
              onClick={stylePrefs.resetToDefaults}
              className="border-white/30 bg-black/30 text-white hover:bg-black/50 pointer-events-auto"
            >
              Reset to Defaults
            </Button>
            <Button 
              onClick={handleSave}
              className="bg-white/90 hover:bg-white text-black pointer-events-auto"
            >
              {showSaved ? "Saved!" : "Save Changes"}
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
