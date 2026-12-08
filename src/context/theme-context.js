import { createContext, useContext } from 'react'

export const THEME_STORAGE_KEY = 'vk-theme'
export const THEME_COLORS = { dark: '#0B0D10', light: '#F7F8FA' }
export const ThemeContext = createContext(null)

export function readSavedTheme() {
  try {
    const value = window.localStorage.getItem(THEME_STORAGE_KEY)
    return value === 'dark' || value === 'light' ? value : null
  } catch {
    return null
  }
}

export function writeSavedTheme(theme) {
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme)
    return true
  } catch {
    return false
  }
}

export function useTheme() {
  const context = useContext(ThemeContext)

  if (!context) {
    throw new Error('useTheme must be used within a ThemeProvider')
  }

  return context
}
