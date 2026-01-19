"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"

export type ColorTheme = "dark" | "light" | "midnight" | "sunset" | "ocean" | "forest"
export type BorderStyle = "rounded" | "sharp" | "pill"
export type DensityLevel = "comfortable" | "cozy" | "compact"
export type FontSize = "small" | "medium" | "large"

interface StylePreferences {
  // Inbox styles
  inboxTheme: ColorTheme
  inboxBorderStyle: BorderStyle
  inboxDensity: DensityLevel
  inboxFontSize: FontSize
  
  // Email details styles
  emailTheme: ColorTheme
  emailBorderStyle: BorderStyle
  emailFontSize: FontSize
  
  // AI Command Center styles
  aiTheme: ColorTheme
  aiBorderStyle: BorderStyle
  aiDensity: DensityLevel
  
  // Global
  blurAmount: number
  accentColor: string
  globalTheme: "dark" | "light"
  glassStyle: "dark" | "white"
}

interface StylePreferencesContextType extends StylePreferences {
  updateInboxStyle: (updates: Partial<Pick<StylePreferences, 'inboxTheme' | 'inboxBorderStyle' | 'inboxDensity' | 'inboxFontSize'>>) => void
  updateEmailStyle: (updates: Partial<Pick<StylePreferences, 'emailTheme' | 'emailBorderStyle' | 'emailFontSize'>>) => void
  updateAIStyle: (updates: Partial<Pick<StylePreferences, 'aiTheme' | 'aiBorderStyle' | 'aiDensity'>>) => void
  updateGlobalStyle: (updates: Partial<Pick<StylePreferences, 'blurAmount' | 'accentColor' | 'globalTheme' | 'glassStyle'>>) => void
  resetToDefaults: () => void
}

const defaultPreferences: StylePreferences = {
  inboxTheme: "dark",
  inboxBorderStyle: "rounded",
  inboxDensity: "comfortable",
  inboxFontSize: "medium",
  emailTheme: "dark",
  emailBorderStyle: "rounded",
  emailFontSize: "medium",
  aiTheme: "dark",
  aiBorderStyle: "rounded",
  aiDensity: "comfortable",
  blurAmount: 80,
  accentColor: "cyan",
  globalTheme: "dark",
  glassStyle: "dark",
}

const StylePreferencesContext = createContext<StylePreferencesContextType | undefined>(undefined)

export function StylePreferencesProvider({ children }: { children: ReactNode }) {
  const [preferences, setPreferences] = useState<StylePreferences>(defaultPreferences)

  useEffect(() => {
    const saved = localStorage.getItem("stylePreferences")
    if (saved) {
      try {
        setPreferences(JSON.parse(saved))
      } catch (e) {
        console.error("Failed to parse saved preferences")
      }
    }
  }, [])

  useEffect(() => {
    localStorage.setItem("stylePreferences", JSON.stringify(preferences))
    document.documentElement.style.setProperty("--glass-blur", `${preferences.blurAmount}px`)
  }, [preferences])

  const updateInboxStyle = (updates: Partial<Pick<StylePreferences, 'inboxTheme' | 'inboxBorderStyle' | 'inboxDensity' | 'inboxFontSize'>>) => {
    setPreferences(prev => ({ ...prev, ...updates }))
  }

  const updateEmailStyle = (updates: Partial<Pick<StylePreferences, 'emailTheme' | 'emailBorderStyle' | 'emailFontSize'>>) => {
    setPreferences(prev => ({ ...prev, ...updates }))
  }

  const updateAIStyle = (updates: Partial<Pick<StylePreferences, 'aiTheme' | 'aiBorderStyle' | 'aiDensity'>>) => {
    setPreferences(prev => ({ ...prev, ...updates }))
  }

  const updateGlobalStyle = (updates: Partial<Pick<StylePreferences, 'blurAmount' | 'accentColor' | 'globalTheme' | 'glassStyle'>>) => {
    setPreferences(prev => ({ ...prev, ...updates }))
  }

  const resetToDefaults = () => {
    setPreferences(defaultPreferences)
  }

  return (
    <StylePreferencesContext.Provider
      value={{
        ...preferences,
        updateInboxStyle,
        updateEmailStyle,
        updateAIStyle,
        updateGlobalStyle,
        resetToDefaults,
      }}
    >
      {children}
    </StylePreferencesContext.Provider>
  )
}

export function useStylePreferences() {
  const context = useContext(StylePreferencesContext)
  if (!context) {
    throw new Error("useStylePreferences must be used within StylePreferencesProvider")
  }
  return context
}

// Utility functions for applying styles
export function getThemeClasses(theme: ColorTheme, component: 'inbox' | 'email' | 'ai') {
  const themes = {
    dark: "bg-black/60 text-white border-white/10",
    light: "bg-white/90 text-gray-900 border-gray-200",
    midnight: "bg-indigo-950/80 text-indigo-50 border-indigo-400/20",
    sunset: "bg-gradient-to-br from-orange-900/70 to-pink-900/70 text-orange-50 border-orange-400/20",
    ocean: "bg-gradient-to-br from-blue-900/70 to-cyan-900/70 text-cyan-50 border-cyan-400/20",
    forest: "bg-gradient-to-br from-green-900/70 to-emerald-900/70 text-emerald-50 border-emerald-400/20",
  }
  return themes[theme]
}

export function getBorderStyleClasses(style: BorderStyle) {
  const styles = {
    rounded: "rounded-xl",
    sharp: "rounded-none",
    pill: "rounded-3xl",
  }
  return styles[style]
}

export function getFontSizeClasses(size: FontSize) {
  const sizes = {
    small: "text-sm",
    medium: "text-base",
    large: "text-lg",
  }
  return sizes[size]
}

export function getDensityClasses(density: DensityLevel) {
  const densities = {
    comfortable: "p-4 gap-4",
    cozy: "p-3 gap-3",
    compact: "p-2 gap-2",
  }
  return densities[density]
}

export function getGlassClasses(glassStyle: "dark" | "white") {
  const styles = {
    dark: "bg-black/60 backdrop-blur-2xl border-white/10",
    white: "bg-white/60 backdrop-blur-2xl border-gray-200/30",
  }
  return styles[glassStyle]
}

export function getGlobalThemeClasses(theme: "dark" | "light") {
  const themes = {
    dark: "bg-black text-white",
    light: "bg-white text-gray-900",
  }
  return themes[theme]
}
