"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Palette } from "lucide-react"

interface ColorTheme {
  name: string
  primary: string
  secondary: string
  background: string
  preview: {
    bg: string
    text: string
    accent: string
  }
}

const colorThemes: ColorTheme[] = [
  {
    name: "Rojo Tradicional",
    primary: "red",
    secondary: "orange",
    background: "from-orange-100 via-red-50 to-yellow-100",
    preview: { bg: "bg-red-600", text: "text-red-800", accent: "bg-orange-200" },
  },
  {
    name: "Azul Océano",
    primary: "blue",
    secondary: "cyan",
    background: "from-blue-100 via-cyan-50 to-sky-100",
    preview: { bg: "bg-blue-600", text: "text-blue-800", accent: "bg-cyan-200" },
  },
  {
    name: "Verde Naturaleza",
    primary: "green",
    secondary: "emerald",
    background: "from-green-100 via-emerald-50 to-teal-100",
    preview: { bg: "bg-green-600", text: "text-green-800", accent: "bg-emerald-200" },
  },
  {
    name: "Púrpura Real",
    primary: "purple",
    secondary: "violet",
    background: "from-purple-100 via-violet-50 to-fuchsia-100",
    preview: { bg: "bg-purple-600", text: "text-purple-800", accent: "bg-violet-200" },
  },
  {
    name: "Naranja Vibrante",
    primary: "orange",
    secondary: "amber",
    background: "from-orange-100 via-amber-50 to-yellow-100",
    preview: { bg: "bg-orange-600", text: "text-orange-800", accent: "bg-amber-200" },
  },
  {
    name: "Rosa Suave",
    primary: "pink",
    secondary: "rose",
    background: "from-pink-100 via-rose-50 to-red-100",
    preview: { bg: "bg-pink-600", text: "text-pink-800", accent: "bg-rose-200" },
  },
]

interface ColorThemeSelectorProps {
  onThemeChange: (theme: ColorTheme) => void
  currentTheme: ColorTheme
}

export function ColorThemeSelector({ onThemeChange, currentTheme }: ColorThemeSelectorProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative">
      <Button
        onClick={() => setIsOpen(!isOpen)}
        variant="outline"
        size="sm"
        className="border-current text-current hover:bg-current/10"
      >
        <Palette className="h-4 w-4 mr-2" />
        Cambiar Colores
      </Button>

      {isOpen && (
        <Card className="absolute top-12 right-0 z-50 w-80 shadow-lg">
          <CardHeader>
            <CardTitle className="text-sm">Selecciona un Tema de Color</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {colorThemes.map((theme) => (
              <button
                key={theme.name}
                onClick={() => {
                  onThemeChange(theme)
                  setIsOpen(false)
                }}
                className={`w-full p-3 rounded-lg border-2 transition-all hover:shadow-md ${
                  currentTheme.name === theme.name
                    ? "border-current shadow-md"
                    : "border-gray-200 hover:border-gray-300"
                }`}
              >
                <div className="flex items-center space-x-3">
                  <div className="flex space-x-1">
                    <div className={`w-4 h-4 rounded-full ${theme.preview.bg}`}></div>
                    <div className={`w-4 h-4 rounded-full ${theme.preview.accent}`}></div>
                  </div>
                  <span className="text-sm font-medium">{theme.name}</span>
                </div>
              </button>
            ))}
          </CardContent>
        </Card>
      )}
    </div>
  )
}
